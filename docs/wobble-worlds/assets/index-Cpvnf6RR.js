(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(r){if(r.ep)return;r.ep=!0;const n=t(r);fetch(r.href,n)}})();var Xa=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Hl(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Tr={exports:{}};var Vl=Tr.exports,Ya;function Gl(){return Ya||(Ya=1,(function(s,e){(function(i,r){s.exports=r()})(Vl,function(){return(function(t){var i={};function r(n){if(i[n])return i[n].exports;var a=i[n]={i:n,l:!1,exports:{}};return t[n].call(a.exports,a,a.exports,r),a.l=!0,a.exports}return r.m=t,r.c=i,r.d=function(n,a,o){r.o(n,a)||Object.defineProperty(n,a,{enumerable:!0,get:o})},r.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},r.t=function(n,a){if(a&1&&(n=r(n)),a&8||a&4&&typeof n=="object"&&n&&n.__esModule)return n;var o=Object.create(null);if(r.r(o),Object.defineProperty(o,"default",{enumerable:!0,value:n}),a&2&&typeof n!="string")for(var c in n)r.d(o,c,(function(u){return n[u]}).bind(null,c));return o},r.n=function(n){var a=n&&n.__esModule?function(){return n.default}:function(){return n};return r.d(a,"a",a),a},r.o=function(n,a){return Object.prototype.hasOwnProperty.call(n,a)},r.p="",r(r.s=20)})([(function(t,i){var r={};t.exports=r,(function(){r._baseDelta=1e3/60,r._nextId=0,r._seed=0,r._nowStartTime=+new Date,r._warnedOnce={},r._decomp=null,r.extend=function(a,o){var c,u;typeof o=="boolean"?(c=2,u=o):(c=1,u=!0);for(var f=c;f<arguments.length;f++){var d=arguments[f];if(d)for(var h in d)u&&d[h]&&d[h].constructor===Object&&(!a[h]||a[h].constructor===Object)?(a[h]=a[h]||{},r.extend(a[h],u,d[h])):a[h]=d[h]}return a},r.clone=function(a,o){return r.extend({},o,a)},r.keys=function(a){if(Object.keys)return Object.keys(a);var o=[];for(var c in a)o.push(c);return o},r.values=function(a){var o=[];if(Object.keys){for(var c=Object.keys(a),u=0;u<c.length;u++)o.push(a[c[u]]);return o}for(var f in a)o.push(a[f]);return o},r.get=function(a,o,c,u){o=o.split(".").slice(c,u);for(var f=0;f<o.length;f+=1)a=a[o[f]];return a},r.set=function(a,o,c,u,f){var d=o.split(".").slice(u,f);return r.get(a,o,0,-1)[d[d.length-1]]=c,c},r.shuffle=function(a){for(var o=a.length-1;o>0;o--){var c=Math.floor(r.random()*(o+1)),u=a[o];a[o]=a[c],a[c]=u}return a},r.choose=function(a){return a[Math.floor(r.random()*a.length)]},r.isElement=function(a){return typeof HTMLElement<"u"?a instanceof HTMLElement:!!(a&&a.nodeType&&a.nodeName)},r.isArray=function(a){return Object.prototype.toString.call(a)==="[object Array]"},r.isFunction=function(a){return typeof a=="function"},r.isPlainObject=function(a){return typeof a=="object"&&a.constructor===Object},r.isString=function(a){return toString.call(a)==="[object String]"},r.clamp=function(a,o,c){return a<o?o:a>c?c:a},r.sign=function(a){return a<0?-1:1},r.now=function(){if(typeof window<"u"&&window.performance){if(window.performance.now)return window.performance.now();if(window.performance.webkitNow)return window.performance.webkitNow()}return Date.now?Date.now():new Date-r._nowStartTime},r.random=function(a,o){return a=typeof a<"u"?a:0,o=typeof o<"u"?o:1,a+n()*(o-a)};var n=function(){return r._seed=(r._seed*9301+49297)%233280,r._seed/233280};r.colorToNumber=function(a){return a=a.replace("#",""),a.length==3&&(a=a.charAt(0)+a.charAt(0)+a.charAt(1)+a.charAt(1)+a.charAt(2)+a.charAt(2)),parseInt(a,16)},r.logLevel=1,r.log=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.log.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.info=function(){console&&r.logLevel>0&&r.logLevel<=2&&console.info.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warn=function(){console&&r.logLevel>0&&r.logLevel<=3&&console.warn.apply(console,["matter-js:"].concat(Array.prototype.slice.call(arguments)))},r.warnOnce=function(){var a=Array.prototype.slice.call(arguments).join(" ");r._warnedOnce[a]||(r.warn(a),r._warnedOnce[a]=!0)},r.deprecated=function(a,o,c){a[o]=r.chain(function(){r.warnOnce("🔅 deprecated 🔅",c)},a[o])},r.nextId=function(){return r._nextId++},r.indexOf=function(a,o){if(a.indexOf)return a.indexOf(o);for(var c=0;c<a.length;c++)if(a[c]===o)return c;return-1},r.map=function(a,o){if(a.map)return a.map(o);for(var c=[],u=0;u<a.length;u+=1)c.push(o(a[u]));return c},r.topologicalSort=function(a){var o=[],c=[],u=[];for(var f in a)!c[f]&&!u[f]&&r._topologicalSort(f,c,u,a,o);return o},r._topologicalSort=function(a,o,c,u,f){var d=u[a]||[];c[a]=!0;for(var h=0;h<d.length;h+=1){var l=d[h];c[l]||o[l]||r._topologicalSort(l,o,c,u,f)}c[a]=!1,o[a]=!0,f.push(a)},r.chain=function(){for(var a=[],o=0;o<arguments.length;o+=1){var c=arguments[o];c._chained?a.push.apply(a,c._chained):a.push(c)}var u=function(){for(var f,d=new Array(arguments.length),h=0,l=arguments.length;h<l;h++)d[h]=arguments[h];for(h=0;h<a.length;h+=1){var g=a[h].apply(f,d);typeof g<"u"&&(f=g)}return f};return u._chained=a,u},r.chainPathBefore=function(a,o,c){return r.set(a,o,r.chain(c,r.get(a,o)))},r.chainPathAfter=function(a,o,c){return r.set(a,o,r.chain(r.get(a,o),c))},r.setDecomp=function(a){r._decomp=a},r.getDecomp=function(){var a=r._decomp;try{!a&&typeof window<"u"&&(a=window.decomp),!a&&typeof Xa<"u"&&(a=Xa.decomp)}catch{a=null}return a}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){var a={min:{x:0,y:0},max:{x:0,y:0}};return n&&r.update(a,n),a},r.update=function(n,a,o){n.min.x=1/0,n.max.x=-1/0,n.min.y=1/0,n.max.y=-1/0;for(var c=0;c<a.length;c++){var u=a[c];u.x>n.max.x&&(n.max.x=u.x),u.x<n.min.x&&(n.min.x=u.x),u.y>n.max.y&&(n.max.y=u.y),u.y<n.min.y&&(n.min.y=u.y)}o&&(o.x>0?n.max.x+=o.x:n.min.x+=o.x,o.y>0?n.max.y+=o.y:n.min.y+=o.y)},r.contains=function(n,a){return a.x>=n.min.x&&a.x<=n.max.x&&a.y>=n.min.y&&a.y<=n.max.y},r.overlaps=function(n,a){return n.min.x<=a.max.x&&n.max.x>=a.min.x&&n.max.y>=a.min.y&&n.min.y<=a.max.y},r.translate=function(n,a){n.min.x+=a.x,n.max.x+=a.x,n.min.y+=a.y,n.max.y+=a.y},r.shift=function(n,a){var o=n.max.x-n.min.x,c=n.max.y-n.min.y;n.min.x=a.x,n.max.x=a.x+o,n.min.y=a.y,n.max.y=a.y+c}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n,a){return{x:n||0,y:a||0}},r.clone=function(n){return{x:n.x,y:n.y}},r.magnitude=function(n){return Math.sqrt(n.x*n.x+n.y*n.y)},r.magnitudeSquared=function(n){return n.x*n.x+n.y*n.y},r.rotate=function(n,a,o){var c=Math.cos(a),u=Math.sin(a);o||(o={});var f=n.x*c-n.y*u;return o.y=n.x*u+n.y*c,o.x=f,o},r.rotateAbout=function(n,a,o,c){var u=Math.cos(a),f=Math.sin(a);c||(c={});var d=o.x+((n.x-o.x)*u-(n.y-o.y)*f);return c.y=o.y+((n.x-o.x)*f+(n.y-o.y)*u),c.x=d,c},r.normalise=function(n){var a=r.magnitude(n);return a===0?{x:0,y:0}:{x:n.x/a,y:n.y/a}},r.dot=function(n,a){return n.x*a.x+n.y*a.y},r.cross=function(n,a){return n.x*a.y-n.y*a.x},r.cross3=function(n,a,o){return(a.x-n.x)*(o.y-n.y)-(a.y-n.y)*(o.x-n.x)},r.add=function(n,a,o){return o||(o={}),o.x=n.x+a.x,o.y=n.y+a.y,o},r.sub=function(n,a,o){return o||(o={}),o.x=n.x-a.x,o.y=n.y-a.y,o},r.mult=function(n,a){return{x:n.x*a,y:n.y*a}},r.div=function(n,a){return{x:n.x/a,y:n.y/a}},r.perp=function(n,a){return a=a===!0?-1:1,{x:a*-n.y,y:a*n.x}},r.neg=function(n){return{x:-n.x,y:-n.y}},r.angle=function(n,a){return Math.atan2(a.y-n.y,a.x-n.x)},r._temp=[r.create(),r.create(),r.create(),r.create(),r.create(),r.create()]})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),o=r(0);(function(){n.create=function(c,u){for(var f=[],d=0;d<c.length;d++){var h=c[d],l={x:h.x,y:h.y,index:d,body:u,isInternal:!1};f.push(l)}return f},n.fromPath=function(c,u){var f=/L?\s*([-\d.e]+)[\s,]*([-\d.e]+)*/ig,d=[];return c.replace(f,function(h,l,g){d.push({x:parseFloat(l),y:parseFloat(g)})}),n.create(d,u)},n.centre=function(c){for(var u=n.area(c,!0),f={x:0,y:0},d,h,l,g=0;g<c.length;g++)l=(g+1)%c.length,d=a.cross(c[g],c[l]),h=a.mult(a.add(c[g],c[l]),d),f=a.add(f,h);return a.div(f,6*u)},n.mean=function(c){for(var u={x:0,y:0},f=0;f<c.length;f++)u.x+=c[f].x,u.y+=c[f].y;return a.div(u,c.length)},n.area=function(c,u){for(var f=0,d=c.length-1,h=0;h<c.length;h++)f+=(c[d].x-c[h].x)*(c[d].y+c[h].y),d=h;return u?f/2:Math.abs(f)/2},n.inertia=function(c,u){for(var f=0,d=0,h=c,l,g,v=0;v<h.length;v++)g=(v+1)%h.length,l=Math.abs(a.cross(h[g],h[v])),f+=l*(a.dot(h[g],h[g])+a.dot(h[g],h[v])+a.dot(h[v],h[v])),d+=l;return u/6*(f/d)},n.translate=function(c,u,f){f=typeof f<"u"?f:1;var d=c.length,h=u.x*f,l=u.y*f,g;for(g=0;g<d;g++)c[g].x+=h,c[g].y+=l;return c},n.rotate=function(c,u,f){if(u!==0){var d=Math.cos(u),h=Math.sin(u),l=f.x,g=f.y,v=c.length,p,m,y,w;for(w=0;w<v;w++)p=c[w],m=p.x-l,y=p.y-g,p.x=l+(m*d-y*h),p.y=g+(m*h+y*d);return c}},n.contains=function(c,u){for(var f=u.x,d=u.y,h=c.length,l=c[h-1],g,v=0;v<h;v++){if(g=c[v],(f-l.x)*(g.y-l.y)+(d-l.y)*(l.x-g.x)>0)return!1;l=g}return!0},n.scale=function(c,u,f,d){if(u===1&&f===1)return c;d=d||n.centre(c);for(var h,l,g=0;g<c.length;g++)h=c[g],l=a.sub(h,d),c[g].x=d.x+l.x*u,c[g].y=d.y+l.y*f;return c},n.chamfer=function(c,u,f,d,h){typeof u=="number"?u=[u]:u=u||[8],f=typeof f<"u"?f:-1,d=d||2,h=h||14;for(var l=[],g=0;g<c.length;g++){var v=c[g-1>=0?g-1:c.length-1],p=c[g],m=c[(g+1)%c.length],y=u[g<u.length?g:u.length-1];if(y===0){l.push(p);continue}var w=a.normalise({x:p.y-v.y,y:v.x-p.x}),E=a.normalise({x:m.y-p.y,y:p.x-m.x}),_=Math.sqrt(2*Math.pow(y,2)),M=a.mult(o.clone(w),y),T=a.normalise(a.mult(a.add(w,E),.5)),A=a.sub(p,a.mult(T,_)),S=f;f===-1&&(S=Math.pow(y,.32)*1.75),S=o.clamp(S,d,h),S%2===1&&(S+=1);for(var x=Math.acos(a.dot(w,E)),b=x/S,C=0;C<S;C++)l.push(a.add(a.rotate(M,b*C),A))}return l},n.clockwiseSort=function(c){var u=n.mean(c);return c.sort(function(f,d){return a.angle(u,f)-a.angle(u,d)}),c},n.isConvex=function(c){var u=0,f=c.length,d,h,l,g;if(f<3)return null;for(d=0;d<f;d++)if(h=(d+1)%f,l=(d+2)%f,g=(c[h].x-c[d].x)*(c[l].y-c[h].y),g-=(c[h].y-c[d].y)*(c[l].x-c[h].x),g<0?u|=1:g>0&&(u|=2),u===3)return!1;return u!==0?!0:null},n.hull=function(c){var u=[],f=[],d,h;for(c=c.slice(0),c.sort(function(l,g){var v=l.x-g.x;return v!==0?v:l.y-g.y}),h=0;h<c.length;h+=1){for(d=c[h];f.length>=2&&a.cross3(f[f.length-2],f[f.length-1],d)<=0;)f.pop();f.push(d)}for(h=c.length-1;h>=0;h-=1){for(d=c[h];u.length>=2&&a.cross3(u[u.length-2],u[u.length-1],d)<=0;)u.pop();u.push(d)}return u.pop(),f.pop(),u.concat(f)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(2),c=r(7),u=r(0),f=r(1),d=r(11);(function(){n._timeCorrection=!0,n._inertiaScale=4,n._nextCollidingGroupId=1,n._nextNonCollidingGroupId=-1,n._nextCategory=1,n._baseDelta=1e3/60,n.create=function(l){var g={id:u.nextId(),type:"body",label:"Body",parts:[],plugin:{},angle:0,vertices:a.fromPath("L 0 0 L 40 0 L 40 40 L 0 40"),position:{x:0,y:0},force:{x:0,y:0},torque:0,positionImpulse:{x:0,y:0},constraintImpulse:{x:0,y:0,angle:0},totalContacts:0,speed:0,angularSpeed:0,velocity:{x:0,y:0},angularVelocity:0,isSensor:!1,isStatic:!1,isSleeping:!1,motion:0,sleepThreshold:60,density:.001,restitution:0,friction:.1,frictionStatic:.5,frictionAir:.01,collisionFilter:{category:1,mask:4294967295,group:0},slop:.05,timeScale:1,render:{visible:!0,opacity:1,strokeStyle:null,fillStyle:null,lineWidth:null,sprite:{xScale:1,yScale:1,xOffset:0,yOffset:0}},events:null,bounds:null,chamfer:null,circleRadius:0,positionPrev:null,anglePrev:0,parent:null,axes:null,area:0,mass:0,inertia:0,deltaTime:16.666666666666668,_original:null},v=u.extend(g,l);return h(v,l),v},n.nextGroup=function(l){return l?n._nextNonCollidingGroupId--:n._nextCollidingGroupId++},n.nextCategory=function(){return n._nextCategory=n._nextCategory<<1,n._nextCategory};var h=function(l,g){g=g||{},n.set(l,{bounds:l.bounds||f.create(l.vertices),positionPrev:l.positionPrev||o.clone(l.position),anglePrev:l.anglePrev||l.angle,vertices:l.vertices,parts:l.parts||[l],isStatic:l.isStatic,isSleeping:l.isSleeping,parent:l.parent||l}),a.rotate(l.vertices,l.angle,l.position),d.rotate(l.axes,l.angle),f.update(l.bounds,l.vertices,l.velocity),n.set(l,{axes:g.axes||l.axes,area:g.area||l.area,mass:g.mass||l.mass,inertia:g.inertia||l.inertia});var v=l.isStatic?"#14151f":u.choose(["#f19648","#f5d259","#f55a3c","#063e7b","#ececd1"]),p=l.isStatic?"#555":"#ccc",m=l.isStatic&&l.render.fillStyle===null?1:0;l.render.fillStyle=l.render.fillStyle||v,l.render.strokeStyle=l.render.strokeStyle||p,l.render.lineWidth=l.render.lineWidth||m,l.render.sprite.xOffset+=-(l.bounds.min.x-l.position.x)/(l.bounds.max.x-l.bounds.min.x),l.render.sprite.yOffset+=-(l.bounds.min.y-l.position.y)/(l.bounds.max.y-l.bounds.min.y)};n.set=function(l,g,v){var p;typeof g=="string"&&(p=g,g={},g[p]=v);for(p in g)if(Object.prototype.hasOwnProperty.call(g,p))switch(v=g[p],p){case"isStatic":n.setStatic(l,v);break;case"isSleeping":c.set(l,v);break;case"mass":n.setMass(l,v);break;case"density":n.setDensity(l,v);break;case"inertia":n.setInertia(l,v);break;case"vertices":n.setVertices(l,v);break;case"position":n.setPosition(l,v);break;case"angle":n.setAngle(l,v);break;case"velocity":n.setVelocity(l,v);break;case"angularVelocity":n.setAngularVelocity(l,v);break;case"speed":n.setSpeed(l,v);break;case"angularSpeed":n.setAngularSpeed(l,v);break;case"parts":n.setParts(l,v);break;case"centre":n.setCentre(l,v);break;default:l[p]=v}},n.setStatic=function(l,g){for(var v=0;v<l.parts.length;v++){var p=l.parts[v];g?(p.isStatic||(p._original={restitution:p.restitution,friction:p.friction,mass:p.mass,inertia:p.inertia,density:p.density,inverseMass:p.inverseMass,inverseInertia:p.inverseInertia}),p.restitution=0,p.friction=1,p.mass=p.inertia=p.density=1/0,p.inverseMass=p.inverseInertia=0,p.positionPrev.x=p.position.x,p.positionPrev.y=p.position.y,p.anglePrev=p.angle,p.angularVelocity=0,p.speed=0,p.angularSpeed=0,p.motion=0):p._original&&(p.restitution=p._original.restitution,p.friction=p._original.friction,p.mass=p._original.mass,p.inertia=p._original.inertia,p.density=p._original.density,p.inverseMass=p._original.inverseMass,p.inverseInertia=p._original.inverseInertia,p._original=null),p.isStatic=g}},n.setMass=function(l,g){var v=l.inertia/(l.mass/6);l.inertia=v*(g/6),l.inverseInertia=1/l.inertia,l.mass=g,l.inverseMass=1/l.mass,l.density=l.mass/l.area},n.setDensity=function(l,g){n.setMass(l,g*l.area),l.density=g},n.setInertia=function(l,g){l.inertia=g,l.inverseInertia=1/l.inertia},n.setVertices=function(l,g){g[0].body===l?l.vertices=g:l.vertices=a.create(g,l),l.axes=d.fromVertices(l.vertices),l.area=a.area(l.vertices),n.setMass(l,l.density*l.area);var v=a.centre(l.vertices);a.translate(l.vertices,v,-1),n.setInertia(l,n._inertiaScale*a.inertia(l.vertices,l.mass)),a.translate(l.vertices,l.position),f.update(l.bounds,l.vertices,l.velocity)},n.setParts=function(l,g,v){var p;for(g=g.slice(0),l.parts.length=0,l.parts.push(l),l.parent=l,p=0;p<g.length;p++){var m=g[p];m!==l&&(m.parent=l,l.parts.push(m))}if(l.parts.length!==1){if(v=typeof v<"u"?v:!0,v){var y=[];for(p=0;p<g.length;p++)y=y.concat(g[p].vertices);a.clockwiseSort(y);var w=a.hull(y),E=a.centre(w);n.setVertices(l,w),a.translate(l.vertices,E)}var _=n._totalProperties(l);l.area=_.area,l.parent=l,l.position.x=_.centre.x,l.position.y=_.centre.y,l.positionPrev.x=_.centre.x,l.positionPrev.y=_.centre.y,n.setMass(l,_.mass),n.setInertia(l,_.inertia),n.setPosition(l,_.centre)}},n.setCentre=function(l,g,v){v?(l.positionPrev.x+=g.x,l.positionPrev.y+=g.y,l.position.x+=g.x,l.position.y+=g.y):(l.positionPrev.x=g.x-(l.position.x-l.positionPrev.x),l.positionPrev.y=g.y-(l.position.y-l.positionPrev.y),l.position.x=g.x,l.position.y=g.y)},n.setPosition=function(l,g,v){var p=o.sub(g,l.position);v?(l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.velocity.x=p.x,l.velocity.y=p.y,l.speed=o.magnitude(p)):(l.positionPrev.x+=p.x,l.positionPrev.y+=p.y);for(var m=0;m<l.parts.length;m++){var y=l.parts[m];y.position.x+=p.x,y.position.y+=p.y,a.translate(y.vertices,p),f.update(y.bounds,y.vertices,l.velocity)}},n.setAngle=function(l,g,v){var p=g-l.angle;v?(l.anglePrev=l.angle,l.angularVelocity=p,l.angularSpeed=Math.abs(p)):l.anglePrev+=p;for(var m=0;m<l.parts.length;m++){var y=l.parts[m];y.angle+=p,a.rotate(y.vertices,p,l.position),d.rotate(y.axes,p),f.update(y.bounds,y.vertices,l.velocity),m>0&&o.rotateAbout(y.position,p,l.position,y.position)}},n.setVelocity=function(l,g){var v=l.deltaTime/n._baseDelta;l.positionPrev.x=l.position.x-g.x*v,l.positionPrev.y=l.position.y-g.y*v,l.velocity.x=(l.position.x-l.positionPrev.x)/v,l.velocity.y=(l.position.y-l.positionPrev.y)/v,l.speed=o.magnitude(l.velocity)},n.getVelocity=function(l){var g=n._baseDelta/l.deltaTime;return{x:(l.position.x-l.positionPrev.x)*g,y:(l.position.y-l.positionPrev.y)*g}},n.getSpeed=function(l){return o.magnitude(n.getVelocity(l))},n.setSpeed=function(l,g){n.setVelocity(l,o.mult(o.normalise(n.getVelocity(l)),g))},n.setAngularVelocity=function(l,g){var v=l.deltaTime/n._baseDelta;l.anglePrev=l.angle-g*v,l.angularVelocity=(l.angle-l.anglePrev)/v,l.angularSpeed=Math.abs(l.angularVelocity)},n.getAngularVelocity=function(l){return(l.angle-l.anglePrev)*n._baseDelta/l.deltaTime},n.getAngularSpeed=function(l){return Math.abs(n.getAngularVelocity(l))},n.setAngularSpeed=function(l,g){n.setAngularVelocity(l,u.sign(n.getAngularVelocity(l))*g)},n.translate=function(l,g,v){n.setPosition(l,o.add(l.position,g),v)},n.rotate=function(l,g,v,p){if(!v)n.setAngle(l,l.angle+g,p);else{var m=Math.cos(g),y=Math.sin(g),w=l.position.x-v.x,E=l.position.y-v.y;n.setPosition(l,{x:v.x+(w*m-E*y),y:v.y+(w*y+E*m)},p),n.setAngle(l,l.angle+g,p)}},n.scale=function(l,g,v,p){var m=0,y=0;p=p||l.position;for(var w=0;w<l.parts.length;w++){var E=l.parts[w];a.scale(E.vertices,g,v,p),E.axes=d.fromVertices(E.vertices),E.area=a.area(E.vertices),n.setMass(E,l.density*E.area),a.translate(E.vertices,{x:-E.position.x,y:-E.position.y}),n.setInertia(E,n._inertiaScale*a.inertia(E.vertices,E.mass)),a.translate(E.vertices,{x:E.position.x,y:E.position.y}),w>0&&(m+=E.area,y+=E.inertia),E.position.x=p.x+(E.position.x-p.x)*g,E.position.y=p.y+(E.position.y-p.y)*v,f.update(E.bounds,E.vertices,l.velocity)}l.parts.length>1&&(l.area=m,l.isStatic||(n.setMass(l,l.density*m),n.setInertia(l,y))),l.circleRadius&&(g===v?l.circleRadius*=g:l.circleRadius=null)},n.update=function(l,g){g=(typeof g<"u"?g:1e3/60)*l.timeScale;var v=g*g,p=n._timeCorrection?g/(l.deltaTime||g):1,m=1-l.frictionAir*(g/u._baseDelta),y=(l.position.x-l.positionPrev.x)*p,w=(l.position.y-l.positionPrev.y)*p;l.velocity.x=y*m+l.force.x/l.mass*v,l.velocity.y=w*m+l.force.y/l.mass*v,l.positionPrev.x=l.position.x,l.positionPrev.y=l.position.y,l.position.x+=l.velocity.x,l.position.y+=l.velocity.y,l.deltaTime=g,l.angularVelocity=(l.angle-l.anglePrev)*m*p+l.torque/l.inertia*v,l.anglePrev=l.angle,l.angle+=l.angularVelocity;for(var E=0;E<l.parts.length;E++){var _=l.parts[E];a.translate(_.vertices,l.velocity),E>0&&(_.position.x+=l.velocity.x,_.position.y+=l.velocity.y),l.angularVelocity!==0&&(a.rotate(_.vertices,l.angularVelocity,l.position),d.rotate(_.axes,l.angularVelocity),E>0&&o.rotateAbout(_.position,l.angularVelocity,l.position,_.position)),f.update(_.bounds,_.vertices,l.velocity)}},n.updateVelocities=function(l){var g=n._baseDelta/l.deltaTime,v=l.velocity;v.x=(l.position.x-l.positionPrev.x)*g,v.y=(l.position.y-l.positionPrev.y)*g,l.speed=Math.sqrt(v.x*v.x+v.y*v.y),l.angularVelocity=(l.angle-l.anglePrev)*g,l.angularSpeed=Math.abs(l.angularVelocity)},n.applyForce=function(l,g,v){var p={x:g.x-l.position.x,y:g.y-l.position.y};l.force.x+=v.x,l.force.y+=v.y,l.torque+=p.x*v.y-p.y*v.x},n._totalProperties=function(l){for(var g={mass:0,area:0,inertia:0,centre:{x:0,y:0}},v=l.parts.length===1?0:1;v<l.parts.length;v++){var p=l.parts[v],m=p.mass!==1/0?p.mass:1;g.mass+=m,g.area+=p.area,g.inertia+=p.inertia,g.centre=o.add(g.centre,o.mult(p.position,m))}return g.centre=o.div(g.centre,g.mass),g}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n.on=function(o,c,u){for(var f=c.split(" "),d,h=0;h<f.length;h++)d=f[h],o.events=o.events||{},o.events[d]=o.events[d]||[],o.events[d].push(u);return u},n.off=function(o,c,u){if(!c){o.events={};return}typeof c=="function"&&(u=c,c=a.keys(o.events).join(" "));for(var f=c.split(" "),d=0;d<f.length;d++){var h=o.events[f[d]],l=[];if(u&&h)for(var g=0;g<h.length;g++)h[g]!==u&&l.push(h[g]);o.events[f[d]]=l}},n.trigger=function(o,c,u){var f,d,h,l,g=o.events;if(g&&a.keys(g).length>0){u||(u={}),f=c.split(" ");for(var v=0;v<f.length;v++)if(d=f[v],h=g[d],h){l=a.clone(u,!1),l.name=d,l.source=o;for(var p=0;p<h.length;p++)h[p].apply(o,[l])}}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(5),o=r(0),c=r(1),u=r(4);(function(){n.create=function(f){return o.extend({id:o.nextId(),type:"composite",parent:null,isModified:!1,bodies:[],constraints:[],composites:[],label:"Composite",plugin:{},cache:{allBodies:null,allConstraints:null,allComposites:null}},f)},n.setModified=function(f,d,h,l){if(f.isModified=d,d&&f.cache&&(f.cache.allBodies=null,f.cache.allConstraints=null,f.cache.allComposites=null),h&&f.parent&&n.setModified(f.parent,d,h,l),l)for(var g=0;g<f.composites.length;g++){var v=f.composites[g];n.setModified(v,d,h,l)}},n.add=function(f,d){var h=[].concat(d);a.trigger(f,"beforeAdd",{object:d});for(var l=0;l<h.length;l++){var g=h[l];switch(g.type){case"body":if(g.parent!==g){o.warn("Composite.add: skipped adding a compound body part (you must add its parent instead)");break}n.addBody(f,g);break;case"constraint":n.addConstraint(f,g);break;case"composite":n.addComposite(f,g);break;case"mouseConstraint":n.addConstraint(f,g.constraint);break}}return a.trigger(f,"afterAdd",{object:d}),f},n.remove=function(f,d,h){var l=[].concat(d);a.trigger(f,"beforeRemove",{object:d});for(var g=0;g<l.length;g++){var v=l[g];switch(v.type){case"body":n.removeBody(f,v,h);break;case"constraint":n.removeConstraint(f,v,h);break;case"composite":n.removeComposite(f,v,h);break;case"mouseConstraint":n.removeConstraint(f,v.constraint);break}}return a.trigger(f,"afterRemove",{object:d}),f},n.addComposite=function(f,d){return f.composites.push(d),d.parent=f,n.setModified(f,!0,!0,!1),f},n.removeComposite=function(f,d,h){var l=o.indexOf(f.composites,d);if(l!==-1){var g=n.allBodies(d);n.removeCompositeAt(f,l);for(var v=0;v<g.length;v++)g[v].sleepCounter=0}if(h)for(var v=0;v<f.composites.length;v++)n.removeComposite(f.composites[v],d,!0);return f},n.removeCompositeAt=function(f,d){return f.composites.splice(d,1),n.setModified(f,!0,!0,!1),f},n.addBody=function(f,d){return f.bodies.push(d),n.setModified(f,!0,!0,!1),f},n.removeBody=function(f,d,h){var l=o.indexOf(f.bodies,d);if(l!==-1&&(n.removeBodyAt(f,l),d.sleepCounter=0),h)for(var g=0;g<f.composites.length;g++)n.removeBody(f.composites[g],d,!0);return f},n.removeBodyAt=function(f,d){return f.bodies.splice(d,1),n.setModified(f,!0,!0,!1),f},n.addConstraint=function(f,d){return f.constraints.push(d),n.setModified(f,!0,!0,!1),f},n.removeConstraint=function(f,d,h){var l=o.indexOf(f.constraints,d);if(l!==-1&&n.removeConstraintAt(f,l),h)for(var g=0;g<f.composites.length;g++)n.removeConstraint(f.composites[g],d,!0);return f},n.removeConstraintAt=function(f,d){return f.constraints.splice(d,1),n.setModified(f,!0,!0,!1),f},n.clear=function(f,d,h){if(h)for(var l=0;l<f.composites.length;l++)n.clear(f.composites[l],d,!0);return d?f.bodies=f.bodies.filter(function(g){return g.isStatic}):f.bodies.length=0,f.constraints.length=0,f.composites.length=0,n.setModified(f,!0,!0,!1),f},n.allBodies=function(f){if(f.cache&&f.cache.allBodies)return f.cache.allBodies;for(var d=[].concat(f.bodies),h=0;h<f.composites.length;h++)d=d.concat(n.allBodies(f.composites[h]));return f.cache&&(f.cache.allBodies=d),d},n.allConstraints=function(f){if(f.cache&&f.cache.allConstraints)return f.cache.allConstraints;for(var d=[].concat(f.constraints),h=0;h<f.composites.length;h++)d=d.concat(n.allConstraints(f.composites[h]));return f.cache&&(f.cache.allConstraints=d),d},n.allComposites=function(f){if(f.cache&&f.cache.allComposites)return f.cache.allComposites;for(var d=[].concat(f.composites),h=0;h<f.composites.length;h++)d=d.concat(n.allComposites(f.composites[h]));return f.cache&&(f.cache.allComposites=d),d},n.get=function(f,d,h){var l,g;switch(h){case"body":l=n.allBodies(f);break;case"constraint":l=n.allConstraints(f);break;case"composite":l=n.allComposites(f).concat(f);break}return l?(g=l.filter(function(v){return v.id.toString()===d.toString()}),g.length===0?null:g[0]):null},n.move=function(f,d,h){return n.remove(f,d),n.add(h,d),f},n.rebase=function(f){for(var d=n.allBodies(f).concat(n.allConstraints(f)).concat(n.allComposites(f)),h=0;h<d.length;h++)d[h].id=o.nextId();return f},n.translate=function(f,d,h){for(var l=h?n.allBodies(f):f.bodies,g=0;g<l.length;g++)u.translate(l[g],d);return f},n.rotate=function(f,d,h,l){for(var g=Math.cos(d),v=Math.sin(d),p=l?n.allBodies(f):f.bodies,m=0;m<p.length;m++){var y=p[m],w=y.position.x-h.x,E=y.position.y-h.y;u.setPosition(y,{x:h.x+(w*g-E*v),y:h.y+(w*v+E*g)}),u.rotate(y,d)}return f},n.scale=function(f,d,h,l,g){for(var v=g?n.allBodies(f):f.bodies,p=0;p<v.length;p++){var m=v[p],y=m.position.x-l.x,w=m.position.y-l.y;u.setPosition(m,{x:l.x+y*d,y:l.y+w*h}),u.scale(m,d,h)}return f},n.bounds=function(f){for(var d=n.allBodies(f),h=[],l=0;l<d.length;l+=1){var g=d[l];h.push(g.bounds.min,g.bounds.max)}return c.create(h)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(4),o=r(5),c=r(0);(function(){n._motionWakeThreshold=.18,n._motionSleepThreshold=.08,n._minBias=.9,n.update=function(u,f){for(var d=f/c._baseDelta,h=n._motionSleepThreshold,l=0;l<u.length;l++){var g=u[l],v=a.getSpeed(g),p=a.getAngularSpeed(g),m=v*v+p*p;if(g.force.x!==0||g.force.y!==0){n.set(g,!1);continue}var y=Math.min(g.motion,m),w=Math.max(g.motion,m);g.motion=n._minBias*y+(1-n._minBias)*w,g.sleepThreshold>0&&g.motion<h?(g.sleepCounter+=1,g.sleepCounter>=g.sleepThreshold/d&&n.set(g,!0)):g.sleepCounter>0&&(g.sleepCounter-=1)}},n.afterCollisions=function(u){for(var f=n._motionSleepThreshold,d=0;d<u.length;d++){var h=u[d];if(h.isActive){var l=h.collision,g=l.bodyA.parent,v=l.bodyB.parent;if(!(g.isSleeping&&v.isSleeping||g.isStatic||v.isStatic)&&(g.isSleeping||v.isSleeping)){var p=g.isSleeping&&!g.isStatic?g:v,m=p===g?v:g;!p.isStatic&&m.motion>f&&n.set(p,!1)}}}},n.set=function(u,f){var d=u.isSleeping;f?(u.isSleeping=!0,u.sleepCounter=u.sleepThreshold,u.positionImpulse.x=0,u.positionImpulse.y=0,u.positionPrev.x=u.position.x,u.positionPrev.y=u.position.y,u.anglePrev=u.angle,u.speed=0,u.angularSpeed=0,u.motion=0,d||o.trigger(u,"sleepStart")):(u.isSleeping=!1,u.sleepCounter=0,d&&o.trigger(u,"sleepEnd"))}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(9);(function(){var c=[],u={overlap:0,axis:null},f={overlap:0,axis:null};n.create=function(d,h){return{pair:null,collided:!1,bodyA:d,bodyB:h,parentA:d.parent,parentB:h.parent,depth:0,normal:{x:0,y:0},tangent:{x:0,y:0},penetration:{x:0,y:0},supports:[null,null],supportCount:0}},n.collides=function(d,h,l){if(n._overlapAxes(u,d.vertices,h.vertices,d.axes),u.overlap<=0||(n._overlapAxes(f,h.vertices,d.vertices,h.axes),f.overlap<=0))return null;var g=l&&l.table[o.id(d,h)],v;g?v=g.collision:(v=n.create(d,h),v.collided=!0,v.bodyA=d.id<h.id?d:h,v.bodyB=d.id<h.id?h:d,v.parentA=v.bodyA.parent,v.parentB=v.bodyB.parent),d=v.bodyA,h=v.bodyB;var p;u.overlap<f.overlap?p=u:p=f;var m=v.normal,y=v.tangent,w=v.penetration,E=v.supports,_=p.overlap,M=p.axis,T=M.x,A=M.y,S=h.position.x-d.position.x,x=h.position.y-d.position.y;T*S+A*x>=0&&(T=-T,A=-A),m.x=T,m.y=A,y.x=-A,y.y=T,w.x=T*_,w.y=A*_,v.depth=_;var b=n._findSupports(d,h,m,1),C=0;if(a.contains(d.vertices,b[0])&&(E[C++]=b[0]),a.contains(d.vertices,b[1])&&(E[C++]=b[1]),C<2){var L=n._findSupports(h,d,m,-1);a.contains(h.vertices,L[0])&&(E[C++]=L[0]),C<2&&a.contains(h.vertices,L[1])&&(E[C++]=L[1])}return C===0&&(E[C++]=b[0]),v.supportCount=C,v},n._overlapAxes=function(d,h,l,g){var v=h.length,p=l.length,m=h[0].x,y=h[0].y,w=l[0].x,E=l[0].y,_=g.length,M=Number.MAX_VALUE,T=0,A,S,x,b,C,L;for(C=0;C<_;C++){var B=g[C],F=B.x,H=B.y,U=m*F+y*H,N=w*F+E*H,k=U,K=N;for(L=1;L<v;L+=1)b=h[L].x*F+h[L].y*H,b>k?k=b:b<U&&(U=b);for(L=1;L<p;L+=1)b=l[L].x*F+l[L].y*H,b>K?K=b:b<N&&(N=b);if(S=k-N,x=K-U,A=S<x?S:x,A<M&&(M=A,T=C,A<=0))break}d.axis=g[T],d.overlap=M},n._findSupports=function(d,h,l,g){var v=h.vertices,p=v.length,m=d.position.x,y=d.position.y,w=l.x*g,E=l.y*g,_=v[0],M=_,T=w*(m-M.x)+E*(y-M.y),A,S,x;for(x=1;x<p;x+=1)M=v[x],S=w*(m-M.x)+E*(y-M.y),S<T&&(T=S,_=M);return A=v[(p+_.index-1)%p],T=w*(m-A.x)+E*(y-A.y),M=v[(_.index+1)%p],w*(m-M.x)+E*(y-M.y)<T?(c[0]=_,c[1]=M,c):(c[0]=_,c[1]=A,c)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(16);(function(){n.create=function(o,c){var u=o.bodyA,f=o.bodyB,d={id:n.id(u,f),bodyA:u,bodyB:f,collision:o,contacts:[a.create(),a.create()],contactCount:0,separation:0,isActive:!0,isSensor:u.isSensor||f.isSensor,timeCreated:c,timeUpdated:c,inverseMass:0,friction:0,frictionStatic:0,restitution:0,slop:0};return n.update(d,o,c),d},n.update=function(o,c,u){var f=c.supports,d=c.supportCount,h=o.contacts,l=c.parentA,g=c.parentB;o.isActive=!0,o.timeUpdated=u,o.collision=c,o.separation=c.depth,o.inverseMass=l.inverseMass+g.inverseMass,o.friction=l.friction<g.friction?l.friction:g.friction,o.frictionStatic=l.frictionStatic>g.frictionStatic?l.frictionStatic:g.frictionStatic,o.restitution=l.restitution>g.restitution?l.restitution:g.restitution,o.slop=l.slop>g.slop?l.slop:g.slop,o.contactCount=d,c.pair=o;var v=f[0],p=h[0],m=f[1],y=h[1];(y.vertex===v||p.vertex===m)&&(h[1]=p,h[0]=p=y,y=h[1]),p.vertex=v,y.vertex=m},n.setActive=function(o,c,u){c?(o.isActive=!0,o.timeUpdated=u):(o.isActive=!1,o.contactCount=0)},n.id=function(o,c){return o.id<c.id?o.id.toString(36)+":"+c.id.toString(36):c.id.toString(36)+":"+o.id.toString(36)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(2),c=r(7),u=r(1),f=r(11),d=r(0);(function(){n._warming=.4,n._torqueDampen=1,n._minLength=1e-6,n.create=function(h){var l=h;l.bodyA&&!l.pointA&&(l.pointA={x:0,y:0}),l.bodyB&&!l.pointB&&(l.pointB={x:0,y:0});var g=l.bodyA?o.add(l.bodyA.position,l.pointA):l.pointA,v=l.bodyB?o.add(l.bodyB.position,l.pointB):l.pointB,p=o.magnitude(o.sub(g,v));l.length=typeof l.length<"u"?l.length:p,l.id=l.id||d.nextId(),l.label=l.label||"Constraint",l.type="constraint",l.stiffness=l.stiffness||(l.length>0?1:.7),l.damping=l.damping||0,l.angularStiffness=l.angularStiffness||0,l.angleA=l.bodyA?l.bodyA.angle:l.angleA,l.angleB=l.bodyB?l.bodyB.angle:l.angleB,l.plugin={};var m={visible:!0,lineWidth:2,strokeStyle:"#ffffff",type:"line",anchors:!0};return l.length===0&&l.stiffness>.1?(m.type="pin",m.anchors=!1):l.stiffness<.9&&(m.type="spring"),l.render=d.extend(m,l.render),l},n.preSolveAll=function(h){for(var l=0;l<h.length;l+=1){var g=h[l],v=g.constraintImpulse;g.isStatic||v.x===0&&v.y===0&&v.angle===0||(g.position.x+=v.x,g.position.y+=v.y,g.angle+=v.angle)}},n.solveAll=function(h,l){for(var g=d.clamp(l/d._baseDelta,0,1),v=0;v<h.length;v+=1){var p=h[v],m=!p.bodyA||p.bodyA&&p.bodyA.isStatic,y=!p.bodyB||p.bodyB&&p.bodyB.isStatic;(m||y)&&n.solve(h[v],g)}for(v=0;v<h.length;v+=1)p=h[v],m=!p.bodyA||p.bodyA&&p.bodyA.isStatic,y=!p.bodyB||p.bodyB&&p.bodyB.isStatic,!m&&!y&&n.solve(h[v],g)},n.solve=function(h,l){var g=h.bodyA,v=h.bodyB,p=h.pointA,m=h.pointB;if(!(!g&&!v)){g&&!g.isStatic&&(o.rotate(p,g.angle-h.angleA,p),h.angleA=g.angle),v&&!v.isStatic&&(o.rotate(m,v.angle-h.angleB,m),h.angleB=v.angle);var y=p,w=m;if(g&&(y=o.add(g.position,p)),v&&(w=o.add(v.position,m)),!(!y||!w)){var E=o.sub(y,w),_=o.magnitude(E);_<n._minLength&&(_=n._minLength);var M=(_-h.length)/_,T=h.stiffness>=1||h.length===0,A=T?h.stiffness*l:h.stiffness*l*l,S=h.damping*l,x=o.mult(E,M*A),b=(g?g.inverseMass:0)+(v?v.inverseMass:0),C=(g?g.inverseInertia:0)+(v?v.inverseInertia:0),L=b+C,B,F,H,U,N;if(S>0){var k=o.create();H=o.div(E,_),N=o.sub(v&&o.sub(v.position,v.positionPrev)||k,g&&o.sub(g.position,g.positionPrev)||k),U=o.dot(H,N)}g&&!g.isStatic&&(F=g.inverseMass/b,g.constraintImpulse.x-=x.x*F,g.constraintImpulse.y-=x.y*F,g.position.x-=x.x*F,g.position.y-=x.y*F,S>0&&(g.positionPrev.x-=S*H.x*U*F,g.positionPrev.y-=S*H.y*U*F),B=o.cross(p,x)/L*n._torqueDampen*g.inverseInertia*(1-h.angularStiffness),g.constraintImpulse.angle-=B,g.angle-=B),v&&!v.isStatic&&(F=v.inverseMass/b,v.constraintImpulse.x+=x.x*F,v.constraintImpulse.y+=x.y*F,v.position.x+=x.x*F,v.position.y+=x.y*F,S>0&&(v.positionPrev.x+=S*H.x*U*F,v.positionPrev.y+=S*H.y*U*F),B=o.cross(m,x)/L*n._torqueDampen*v.inverseInertia*(1-h.angularStiffness),v.constraintImpulse.angle+=B,v.angle+=B)}}},n.postSolveAll=function(h){for(var l=0;l<h.length;l++){var g=h[l],v=g.constraintImpulse;if(!(g.isStatic||v.x===0&&v.y===0&&v.angle===0)){c.set(g,!1);for(var p=0;p<g.parts.length;p++){var m=g.parts[p];a.translate(m.vertices,v),p>0&&(m.position.x+=v.x,m.position.y+=v.y),v.angle!==0&&(a.rotate(m.vertices,v.angle,g.position),f.rotate(m.axes,v.angle),p>0&&o.rotateAbout(m.position,v.angle,g.position,m.position)),u.update(m.bounds,m.vertices,g.velocity)}v.angle*=n._warming,v.x*=n._warming,v.y*=n._warming}}},n.pointAWorld=function(h){return{x:(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),y:(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0)}},n.pointBWorld=function(h){return{x:(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),y:(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0)}},n.currentLength=function(h){var l=(h.bodyA?h.bodyA.position.x:0)+(h.pointA?h.pointA.x:0),g=(h.bodyA?h.bodyA.position.y:0)+(h.pointA?h.pointA.y:0),v=(h.bodyB?h.bodyB.position.x:0)+(h.pointB?h.pointB.x:0),p=(h.bodyB?h.bodyB.position.y:0)+(h.pointB?h.pointB.y:0),m=l-v,y=g-p;return Math.sqrt(m*m+y*y)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),o=r(0);(function(){n.fromVertices=function(c){for(var u={},f=0;f<c.length;f++){var d=(f+1)%c.length,h=a.normalise({x:c[d].y-c[f].y,y:c[f].x-c[d].x}),l=h.y===0?1/0:h.x/h.y;l=l.toFixed(3).toString(),u[l]=h}return o.values(u)},n.rotate=function(c,u){if(u!==0)for(var f=Math.cos(u),d=Math.sin(u),h=0;h<c.length;h++){var l=c[h],g;g=l.x*f-l.y*d,l.y=l.x*d+l.y*f,l.x=g}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(0),c=r(4),u=r(1),f=r(2);(function(){n.rectangle=function(d,h,l,g,v){v=v||{};var p={label:"Rectangle Body",position:{x:d,y:h},vertices:a.fromPath("L 0 0 L "+l+" 0 L "+l+" "+g+" L 0 "+g)};if(v.chamfer){var m=v.chamfer;p.vertices=a.chamfer(p.vertices,m.radius,m.quality,m.qualityMin,m.qualityMax),delete v.chamfer}return c.create(o.extend({},p,v))},n.trapezoid=function(d,h,l,g,v,p){p=p||{},v>=1&&o.warn("Bodies.trapezoid: slope parameter must be < 1."),v*=.5;var m=(1-v*2)*l,y=l*v,w=y+m,E=w+y,_;v<.5?_="L 0 0 L "+y+" "+-g+" L "+w+" "+-g+" L "+E+" 0":_="L 0 0 L "+w+" "+-g+" L "+E+" 0";var M={label:"Trapezoid Body",position:{x:d,y:h},vertices:a.fromPath(_)};if(p.chamfer){var T=p.chamfer;M.vertices=a.chamfer(M.vertices,T.radius,T.quality,T.qualityMin,T.qualityMax),delete p.chamfer}return c.create(o.extend({},M,p))},n.circle=function(d,h,l,g,v){g=g||{};var p={label:"Circle Body",circleRadius:l};v=v||25;var m=Math.ceil(Math.max(10,Math.min(v,l)));return m%2===1&&(m+=1),n.polygon(d,h,m,l,o.extend({},p,g))},n.polygon=function(d,h,l,g,v){if(v=v||{},l<3)return n.circle(d,h,g,v);for(var p=2*Math.PI/l,m="",y=p*.5,w=0;w<l;w+=1){var E=y+w*p,_=Math.cos(E)*g,M=Math.sin(E)*g;m+="L "+_.toFixed(3)+" "+M.toFixed(3)+" "}var T={label:"Polygon Body",position:{x:d,y:h},vertices:a.fromPath(m)};if(v.chamfer){var A=v.chamfer;T.vertices=a.chamfer(T.vertices,A.radius,A.quality,A.qualityMin,A.qualityMax),delete v.chamfer}return c.create(o.extend({},T,v))},n.fromVertices=function(d,h,l,g,v,p,m,y){var w=o.getDecomp(),E,_,M,T,A,S,x,b,C,L,B;for(E=!!(w&&w.quickDecomp),g=g||{},M=[],v=typeof v<"u"?v:!1,p=typeof p<"u"?p:.01,m=typeof m<"u"?m:10,y=typeof y<"u"?y:.01,o.isArray(l[0])||(l=[l]),L=0;L<l.length;L+=1)if(S=l[L],T=a.isConvex(S),A=!T,A&&!E&&o.warnOnce("Bodies.fromVertices: Install the 'poly-decomp' library and use Common.setDecomp or provide 'decomp' as a global to decompose concave vertices."),T||!E)T?S=a.clockwiseSort(S):S=a.hull(S),M.push({position:{x:d,y:h},vertices:S});else{var F=S.map(function(X){return[X.x,X.y]});w.makeCCW(F),p!==!1&&w.removeCollinearPoints(F,p),y!==!1&&w.removeDuplicatePoints&&w.removeDuplicatePoints(F,y);var H=w.quickDecomp(F);for(x=0;x<H.length;x++){var U=H[x],N=U.map(function(X){return{x:X[0],y:X[1]}});m>0&&a.area(N)<m||M.push({position:a.centre(N),vertices:N})}}for(x=0;x<M.length;x++)M[x]=c.create(o.extend(M[x],g));if(v){var k=5;for(x=0;x<M.length;x++){var K=M[x];for(b=x+1;b<M.length;b++){var Q=M[b];if(u.overlaps(K.bounds,Q.bounds)){var me=K.vertices,Te=Q.vertices;for(C=0;C<K.vertices.length;C++)for(B=0;B<Q.vertices.length;B++){var ze=f.magnitudeSquared(f.sub(me[(C+1)%me.length],Te[B])),De=f.magnitudeSquared(f.sub(me[C],Te[(B+1)%Te.length]));ze<k&&De<k&&(me[C].isInternal=!0,Te[B].isInternal=!0)}}}}}return M.length>1?(_=c.create(o.extend({parts:M.slice(0)},g)),c.setPosition(_,{x:d,y:h}),_):M[0]}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0),o=r(8);(function(){n.create=function(c){var u={bodies:[],collisions:[],pairs:null};return a.extend(u,c)},n.setBodies=function(c,u){c.bodies=u.slice(0)},n.clear=function(c){c.bodies=[],c.collisions=[]},n.collisions=function(c){var u=c.pairs,f=c.bodies,d=f.length,h=n.canCollide,l=o.collides,g=c.collisions,v=0,p,m;for(f.sort(n._compareBoundsX),p=0;p<d;p++){var y=f[p],w=y.bounds,E=y.bounds.max.x,_=y.bounds.max.y,M=y.bounds.min.y,T=y.isStatic||y.isSleeping,A=y.parts.length,S=A===1;for(m=p+1;m<d;m++){var x=f[m],b=x.bounds;if(b.min.x>E)break;if(!(_<b.min.y||M>b.max.y)&&!(T&&(x.isStatic||x.isSleeping))&&h(y.collisionFilter,x.collisionFilter)){var C=x.parts.length;if(S&&C===1){var L=l(y,x,u);L&&(g[v++]=L)}else for(var B=A>1?1:0,F=C>1?1:0,H=B;H<A;H++)for(var U=y.parts[H],w=U.bounds,N=F;N<C;N++){var k=x.parts[N],b=k.bounds;if(!(w.min.x>b.max.x||w.max.x<b.min.x||w.max.y<b.min.y||w.min.y>b.max.y)){var L=l(U,k,u);L&&(g[v++]=L)}}}}}return g.length!==v&&(g.length=v),g},n.canCollide=function(c,u){return c.group===u.group&&c.group!==0?c.group>0:(c.mask&u.category)!==0&&(u.mask&c.category)!==0},n._compareBoundsX=function(c,u){return c.bounds.min.x-u.bounds.min.x}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n.create=function(o){var c={};return o||a.log("Mouse.create: element was undefined, defaulting to document.body","warn"),c.element=o||document.body,c.absolute={x:0,y:0},c.position={x:0,y:0},c.mousedownPosition={x:0,y:0},c.mouseupPosition={x:0,y:0},c.offset={x:0,y:0},c.scale={x:1,y:1},c.wheelDelta=0,c.button=-1,c.pixelRatio=parseInt(c.element.getAttribute("data-pixel-ratio"),10)||1,c.sourceEvents={mousemove:null,mousedown:null,mouseup:null,mousewheel:null},c.mousemove=function(u){var f=n._getRelativeMousePosition(u,c.element,c.pixelRatio),d=u.changedTouches;d&&(c.button=0,u.preventDefault()),c.absolute.x=f.x,c.absolute.y=f.y,c.position.x=c.absolute.x*c.scale.x+c.offset.x,c.position.y=c.absolute.y*c.scale.y+c.offset.y,c.sourceEvents.mousemove=u},c.mousedown=function(u){var f=n._getRelativeMousePosition(u,c.element,c.pixelRatio),d=u.changedTouches;d?(c.button=0,u.preventDefault()):c.button=u.button,c.absolute.x=f.x,c.absolute.y=f.y,c.position.x=c.absolute.x*c.scale.x+c.offset.x,c.position.y=c.absolute.y*c.scale.y+c.offset.y,c.mousedownPosition.x=c.position.x,c.mousedownPosition.y=c.position.y,c.sourceEvents.mousedown=u},c.mouseup=function(u){var f=n._getRelativeMousePosition(u,c.element,c.pixelRatio),d=u.changedTouches;d&&u.preventDefault(),c.button=-1,c.absolute.x=f.x,c.absolute.y=f.y,c.position.x=c.absolute.x*c.scale.x+c.offset.x,c.position.y=c.absolute.y*c.scale.y+c.offset.y,c.mouseupPosition.x=c.position.x,c.mouseupPosition.y=c.position.y,c.sourceEvents.mouseup=u},c.mousewheel=function(u){c.wheelDelta=Math.max(-1,Math.min(1,u.wheelDelta||-u.detail)),u.preventDefault(),c.sourceEvents.mousewheel=u},n.setElement(c,c.element),c},n.setElement=function(o,c){o.element=c,c.addEventListener("mousemove",o.mousemove,{passive:!0}),c.addEventListener("mousedown",o.mousedown,{passive:!0}),c.addEventListener("mouseup",o.mouseup,{passive:!0}),c.addEventListener("wheel",o.mousewheel,{passive:!1}),c.addEventListener("touchmove",o.mousemove,{passive:!1}),c.addEventListener("touchstart",o.mousedown,{passive:!1}),c.addEventListener("touchend",o.mouseup,{passive:!1})},n.clearSourceEvents=function(o){o.sourceEvents.mousemove=null,o.sourceEvents.mousedown=null,o.sourceEvents.mouseup=null,o.sourceEvents.mousewheel=null,o.wheelDelta=0},n.setOffset=function(o,c){o.offset.x=c.x,o.offset.y=c.y,o.position.x=o.absolute.x*o.scale.x+o.offset.x,o.position.y=o.absolute.y*o.scale.y+o.offset.y},n.setScale=function(o,c){o.scale.x=c.x,o.scale.y=c.y,o.position.x=o.absolute.x*o.scale.x+o.offset.x,o.position.y=o.absolute.y*o.scale.y+o.offset.y},n._getRelativeMousePosition=function(o,c,u){var f=c.getBoundingClientRect(),d=document.documentElement||document.body.parentNode||document.body,h=window.pageXOffset!==void 0?window.pageXOffset:d.scrollLeft,l=window.pageYOffset!==void 0?window.pageYOffset:d.scrollTop,g=o.changedTouches,v,p;return g?(v=g[0].pageX-f.left-h,p=g[0].pageY-f.top-l):(v=o.pageX-f.left-h,p=o.pageY-f.top-l),{x:v/(c.clientWidth/(c.width||c.clientWidth)*u),y:p/(c.clientHeight/(c.height||c.clientHeight)*u)}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(0);(function(){n._registry={},n.register=function(o){if(n.isPlugin(o)||a.warn("Plugin.register:",n.toString(o),"does not implement all required fields."),o.name in n._registry){var c=n._registry[o.name],u=n.versionParse(o.version).number,f=n.versionParse(c.version).number;u>f?(a.warn("Plugin.register:",n.toString(c),"was upgraded to",n.toString(o)),n._registry[o.name]=o):u<f?a.warn("Plugin.register:",n.toString(c),"can not be downgraded to",n.toString(o)):o!==c&&a.warn("Plugin.register:",n.toString(o),"is already registered to different plugin object")}else n._registry[o.name]=o;return o},n.resolve=function(o){return n._registry[n.dependencyParse(o).name]},n.toString=function(o){return typeof o=="string"?o:(o.name||"anonymous")+"@"+(o.version||o.range||"0.0.0")},n.isPlugin=function(o){return o&&o.name&&o.version&&o.install},n.isUsed=function(o,c){return o.used.indexOf(c)>-1},n.isFor=function(o,c){var u=o.for&&n.dependencyParse(o.for);return!o.for||c.name===u.name&&n.versionSatisfies(c.version,u.range)},n.use=function(o,c){if(o.uses=(o.uses||[]).concat(c||[]),o.uses.length===0){a.warn("Plugin.use:",n.toString(o),"does not specify any dependencies to install.");return}for(var u=n.dependencies(o),f=a.topologicalSort(u),d=[],h=0;h<f.length;h+=1)if(f[h]!==o.name){var l=n.resolve(f[h]);if(!l){d.push("❌ "+f[h]);continue}n.isUsed(o,l.name)||(n.isFor(l,o)||(a.warn("Plugin.use:",n.toString(l),"is for",l.for,"but installed on",n.toString(o)+"."),l._warned=!0),l.install?l.install(o):(a.warn("Plugin.use:",n.toString(l),"does not specify an install function."),l._warned=!0),l._warned?(d.push("🔶 "+n.toString(l)),delete l._warned):d.push("✅ "+n.toString(l)),o.used.push(l.name))}d.length>0&&a.info(d.join("  "))},n.dependencies=function(o,c){var u=n.dependencyParse(o),f=u.name;if(c=c||{},!(f in c)){o=n.resolve(o)||o,c[f]=a.map(o.uses||[],function(h){n.isPlugin(h)&&n.register(h);var l=n.dependencyParse(h),g=n.resolve(h);return g&&!n.versionSatisfies(g.version,l.range)?(a.warn("Plugin.dependencies:",n.toString(g),"does not satisfy",n.toString(l),"used by",n.toString(u)+"."),g._warned=!0,o._warned=!0):g||(a.warn("Plugin.dependencies:",n.toString(h),"used by",n.toString(u),"could not be resolved."),o._warned=!0),l.name});for(var d=0;d<c[f].length;d+=1)n.dependencies(c[f][d],c);return c}},n.dependencyParse=function(o){if(a.isString(o)){var c=/^[\w-]+(@(\*|[\^~]?\d+\.\d+\.\d+(-[0-9A-Za-z-+]+)?))?$/;return c.test(o)||a.warn("Plugin.dependencyParse:",o,"is not a valid dependency string."),{name:o.split("@")[0],range:o.split("@")[1]||"*"}}return{name:o.name,range:o.range||o.version}},n.versionParse=function(o){var c=/^(\*)|(\^|~|>=|>)?\s*((\d+)\.(\d+)\.(\d+))(-[0-9A-Za-z-+]+)?$/;c.test(o)||a.warn("Plugin.versionParse:",o,"is not a valid version or range.");var u=c.exec(o),f=Number(u[4]),d=Number(u[5]),h=Number(u[6]);return{isRange:!!(u[1]||u[2]),version:u[3],range:o,operator:u[1]||u[2]||"",major:f,minor:d,patch:h,parts:[f,d,h],prerelease:u[7],number:f*1e8+d*1e4+h}},n.versionSatisfies=function(o,c){c=c||"*";var u=n.versionParse(c),f=n.versionParse(o);if(u.isRange){if(u.operator==="*"||o==="*")return!0;if(u.operator===">")return f.number>u.number;if(u.operator===">=")return f.number>=u.number;if(u.operator==="~")return f.major===u.major&&f.minor===u.minor&&f.patch>=u.patch;if(u.operator==="^")return u.major>0?f.major===u.major&&f.number>=u.number:u.minor>0?f.minor===u.minor&&f.patch>=u.patch:f.patch===u.patch}return o===c||o==="*"}})()}),(function(t,i){var r={};t.exports=r,(function(){r.create=function(n){return{vertex:n,normalImpulse:0,tangentImpulse:0}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(7),o=r(18),c=r(13),u=r(19),f=r(5),d=r(6),h=r(10),l=r(0),g=r(4);(function(){n._deltaMax=1e3/60,n.create=function(v){v=v||{};var p={positionIterations:6,velocityIterations:4,constraintIterations:2,enableSleeping:!1,events:[],plugin:{},gravity:{x:0,y:1,scale:.001},timing:{timestamp:0,timeScale:1,lastDelta:0,lastElapsed:0,lastUpdatesPerFrame:0}},m=l.extend(p,v);return m.world=v.world||d.create({label:"World"}),m.pairs=v.pairs||u.create(),m.detector=v.detector||c.create(),m.detector.pairs=m.pairs,m.grid={buckets:[]},m.world.gravity=m.gravity,m.broadphase=m.grid,m.metrics={},m},n.update=function(v,p){var m=l.now(),y=v.world,w=v.detector,E=v.pairs,_=v.timing,M=_.timestamp,T;p>n._deltaMax&&l.warnOnce("Matter.Engine.update: delta argument is recommended to be less than or equal to",n._deltaMax.toFixed(3),"ms."),p=typeof p<"u"?p:l._baseDelta,p*=_.timeScale,_.timestamp+=p,_.lastDelta=p;var A={timestamp:_.timestamp,delta:p};f.trigger(v,"beforeUpdate",A);var S=d.allBodies(y),x=d.allConstraints(y);for(y.isModified&&(c.setBodies(w,S),d.setModified(y,!1,!1,!0)),v.enableSleeping&&a.update(S,p),n._bodiesApplyGravity(S,v.gravity),p>0&&n._bodiesUpdate(S,p),f.trigger(v,"beforeSolve",A),h.preSolveAll(S),T=0;T<v.constraintIterations;T++)h.solveAll(x,p);h.postSolveAll(S);var b=c.collisions(w);u.update(E,b,M),v.enableSleeping&&a.afterCollisions(E.list),E.collisionStart.length>0&&f.trigger(v,"collisionStart",{pairs:E.collisionStart,timestamp:_.timestamp,delta:p});var C=l.clamp(20/v.positionIterations,0,1);for(o.preSolvePosition(E.list),T=0;T<v.positionIterations;T++)o.solvePosition(E.list,p,C);for(o.postSolvePosition(S),h.preSolveAll(S),T=0;T<v.constraintIterations;T++)h.solveAll(x,p);for(h.postSolveAll(S),o.preSolveVelocity(E.list),T=0;T<v.velocityIterations;T++)o.solveVelocity(E.list,p);return n._bodiesUpdateVelocities(S),E.collisionActive.length>0&&f.trigger(v,"collisionActive",{pairs:E.collisionActive,timestamp:_.timestamp,delta:p}),E.collisionEnd.length>0&&f.trigger(v,"collisionEnd",{pairs:E.collisionEnd,timestamp:_.timestamp,delta:p}),n._bodiesClearForces(S),f.trigger(v,"afterUpdate",A),v.timing.lastElapsed=l.now()-m,v},n.merge=function(v,p){if(l.extend(v,p),p.world){v.world=p.world,n.clear(v);for(var m=d.allBodies(v.world),y=0;y<m.length;y++){var w=m[y];a.set(w,!1),w.id=l.nextId()}}},n.clear=function(v){u.clear(v.pairs),c.clear(v.detector)},n._bodiesClearForces=function(v){for(var p=v.length,m=0;m<p;m++){var y=v[m];y.force.x=0,y.force.y=0,y.torque=0}},n._bodiesApplyGravity=function(v,p){var m=typeof p.scale<"u"?p.scale:.001,y=v.length;if(!(p.x===0&&p.y===0||m===0))for(var w=0;w<y;w++){var E=v[w];E.isStatic||E.isSleeping||(E.force.y+=E.mass*p.y*m,E.force.x+=E.mass*p.x*m)}},n._bodiesUpdate=function(v,p){for(var m=v.length,y=0;y<m;y++){var w=v[y];w.isStatic||w.isSleeping||g.update(w,p)}},n._bodiesUpdateVelocities=function(v){for(var p=v.length,m=0;m<p;m++)g.updateVelocities(v[m])}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(0),c=r(1);(function(){n._restingThresh=2,n._restingThreshTangent=Math.sqrt(6),n._positionDampen=.9,n._positionWarming=.8,n._frictionNormalMultiplier=5,n._frictionMaxStatic=Number.MAX_VALUE,n.preSolvePosition=function(u){var f,d,h,l=u.length;for(f=0;f<l;f++)d=u[f],d.isActive&&(h=d.contactCount,d.collision.parentA.totalContacts+=h,d.collision.parentB.totalContacts+=h)},n.solvePosition=function(u,f,d){var h,l,g,v,p,m,y,w,E=n._positionDampen*(d||1),_=o.clamp(f/o._baseDelta,0,1),M=u.length;for(h=0;h<M;h++)l=u[h],!(!l.isActive||l.isSensor)&&(g=l.collision,v=g.parentA,p=g.parentB,m=g.normal,l.separation=g.depth+m.x*(p.positionImpulse.x-v.positionImpulse.x)+m.y*(p.positionImpulse.y-v.positionImpulse.y));for(h=0;h<M;h++)l=u[h],!(!l.isActive||l.isSensor)&&(g=l.collision,v=g.parentA,p=g.parentB,m=g.normal,w=l.separation-l.slop*_,(v.isStatic||p.isStatic)&&(w*=2),v.isStatic||v.isSleeping||(y=E/v.totalContacts,v.positionImpulse.x+=m.x*w*y,v.positionImpulse.y+=m.y*w*y),p.isStatic||p.isSleeping||(y=E/p.totalContacts,p.positionImpulse.x-=m.x*w*y,p.positionImpulse.y-=m.y*w*y))},n.postSolvePosition=function(u){for(var f=n._positionWarming,d=u.length,h=a.translate,l=c.update,g=0;g<d;g++){var v=u[g],p=v.positionImpulse,m=p.x,y=p.y,w=v.velocity;if(v.totalContacts=0,m!==0||y!==0){for(var E=0;E<v.parts.length;E++){var _=v.parts[E];h(_.vertices,p),l(_.bounds,_.vertices,w),_.position.x+=m,_.position.y+=y}v.positionPrev.x+=m,v.positionPrev.y+=y,m*w.x+y*w.y<0?(p.x=0,p.y=0):(p.x*=f,p.y*=f)}}},n.preSolveVelocity=function(u){var f=u.length,d,h;for(d=0;d<f;d++){var l=u[d];if(!(!l.isActive||l.isSensor)){var g=l.contacts,v=l.contactCount,p=l.collision,m=p.parentA,y=p.parentB,w=p.normal,E=p.tangent;for(h=0;h<v;h++){var _=g[h],M=_.vertex,T=_.normalImpulse,A=_.tangentImpulse;if(T!==0||A!==0){var S=w.x*T+E.x*A,x=w.y*T+E.y*A;m.isStatic||m.isSleeping||(m.positionPrev.x+=S*m.inverseMass,m.positionPrev.y+=x*m.inverseMass,m.anglePrev+=m.inverseInertia*((M.x-m.position.x)*x-(M.y-m.position.y)*S)),y.isStatic||y.isSleeping||(y.positionPrev.x-=S*y.inverseMass,y.positionPrev.y-=x*y.inverseMass,y.anglePrev-=y.inverseInertia*((M.x-y.position.x)*x-(M.y-y.position.y)*S))}}}}},n.solveVelocity=function(u,f){var d=f/o._baseDelta,h=d*d,l=h*d,g=-n._restingThresh*d,v=n._restingThreshTangent,p=n._frictionNormalMultiplier*d,m=n._frictionMaxStatic,y=u.length,w,E,_,M;for(_=0;_<y;_++){var T=u[_];if(!(!T.isActive||T.isSensor)){var A=T.collision,S=A.parentA,x=A.parentB,b=A.normal.x,C=A.normal.y,L=A.tangent.x,B=A.tangent.y,F=T.inverseMass,H=T.friction*T.frictionStatic*p,U=T.contacts,N=T.contactCount,k=1/N,K=S.position.x-S.positionPrev.x,Q=S.position.y-S.positionPrev.y,me=S.angle-S.anglePrev,Te=x.position.x-x.positionPrev.x,ze=x.position.y-x.positionPrev.y,De=x.angle-x.anglePrev;for(M=0;M<N;M++){var X=U[M],J=X.vertex,oe=J.x-S.position.x,we=J.y-S.position.y,de=J.x-x.position.x,Ie=J.y-x.position.y,qe=K-we*me,I=Q+oe*me,et=Te-Ie*De,Ue=ze+de*De,Re=qe-et,ve=I-Ue,Ze=b*Re+C*ve,he=L*Re+B*ve,Ne=T.separation+Ze,at=Math.min(Ne,1);at=Ne<0?0:at;var it=at*H;he<-it||he>it?(E=he>0?he:-he,w=T.friction*(he>0?1:-1)*l,w<-E?w=-E:w>E&&(w=E)):(w=he,E=m);var D=oe*C-we*b,R=de*C-Ie*b,G=k/(F+S.inverseInertia*D*D+x.inverseInertia*R*R),$=(1+T.restitution)*Ze*G;if(w*=G,Ze<g)X.normalImpulse=0;else{var ee=X.normalImpulse;X.normalImpulse+=$,X.normalImpulse>0&&(X.normalImpulse=0),$=X.normalImpulse-ee}if(he<-v||he>v)X.tangentImpulse=0;else{var Z=X.tangentImpulse;X.tangentImpulse+=w,X.tangentImpulse<-E&&(X.tangentImpulse=-E),X.tangentImpulse>E&&(X.tangentImpulse=E),w=X.tangentImpulse-Z}var _e=b*$+L*w,se=C*$+B*w;S.isStatic||S.isSleeping||(S.positionPrev.x+=_e*S.inverseMass,S.positionPrev.y+=se*S.inverseMass,S.anglePrev+=(oe*se-we*_e)*S.inverseInertia),x.isStatic||x.isSleeping||(x.positionPrev.x-=_e*x.inverseMass,x.positionPrev.y-=se*x.inverseMass,x.anglePrev-=(de*se-Ie*_e)*x.inverseInertia)}}}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(9),o=r(0);(function(){n.create=function(c){return o.extend({table:{},list:[],collisionStart:[],collisionActive:[],collisionEnd:[]},c)},n.update=function(c,u,f){var d=a.update,h=a.create,l=a.setActive,g=c.table,v=c.list,p=v.length,m=p,y=c.collisionStart,w=c.collisionEnd,E=c.collisionActive,_=u.length,M=0,T=0,A=0,S,x,b;for(b=0;b<_;b++)S=u[b],x=S.pair,x?(x.isActive&&(E[A++]=x),d(x,S,f)):(x=h(S,f),g[x.id]=x,y[M++]=x,v[m++]=x);for(m=0,p=v.length,b=0;b<p;b++)x=v[b],x.timeUpdated>=f?v[m++]=x:(l(x,!1,f),x.collision.bodyA.sleepCounter>0&&x.collision.bodyB.sleepCounter>0?v[m++]=x:(w[T++]=x,delete g[x.id]));v.length!==m&&(v.length=m),y.length!==M&&(y.length=M),w.length!==T&&(w.length=T),E.length!==A&&(E.length=A)},n.clear=function(c){return c.table={},c.list.length=0,c.collisionStart.length=0,c.collisionActive.length=0,c.collisionEnd.length=0,c}})()}),(function(t,i,r){var n=t.exports=r(21);n.Axes=r(11),n.Bodies=r(12),n.Body=r(4),n.Bounds=r(1),n.Collision=r(8),n.Common=r(0),n.Composite=r(6),n.Composites=r(22),n.Constraint=r(10),n.Contact=r(16),n.Detector=r(13),n.Engine=r(17),n.Events=r(5),n.Grid=r(23),n.Mouse=r(14),n.MouseConstraint=r(24),n.Pair=r(9),n.Pairs=r(19),n.Plugin=r(15),n.Query=r(25),n.Render=r(26),n.Resolver=r(18),n.Runner=r(27),n.SAT=r(28),n.Sleeping=r(7),n.Svg=r(29),n.Vector=r(2),n.Vertices=r(3),n.World=r(30),n.Engine.run=n.Runner.run,n.Common.deprecated(n.Engine,"run","Engine.run ➤ use Matter.Runner.run(engine) instead")}),(function(t,i,r){var n={};t.exports=n;var a=r(15),o=r(0);(function(){n.name="matter-js",n.version="0.20.0",n.uses=[],n.used=[],n.use=function(){a.use(n,Array.prototype.slice.call(arguments))},n.before=function(c,u){return c=c.replace(/^Matter./,""),o.chainPathBefore(n,c,u)},n.after=function(c,u){return c=c.replace(/^Matter./,""),o.chainPathAfter(n,c,u)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(6),o=r(10),c=r(0),u=r(4),f=r(12),d=c.deprecated;(function(){n.stack=function(h,l,g,v,p,m,y){for(var w=a.create({label:"Stack"}),E=h,_=l,M,T=0,A=0;A<v;A++){for(var S=0,x=0;x<g;x++){var b=y(E,_,x,A,M,T);if(b){var C=b.bounds.max.y-b.bounds.min.y,L=b.bounds.max.x-b.bounds.min.x;C>S&&(S=C),u.translate(b,{x:L*.5,y:C*.5}),E=b.bounds.max.x+p,a.addBody(w,b),M=b,T+=1}else E+=p}_+=S+m,E=h}return w},n.chain=function(h,l,g,v,p,m){for(var y=h.bodies,w=1;w<y.length;w++){var E=y[w-1],_=y[w],M=E.bounds.max.y-E.bounds.min.y,T=E.bounds.max.x-E.bounds.min.x,A=_.bounds.max.y-_.bounds.min.y,S=_.bounds.max.x-_.bounds.min.x,x={bodyA:E,pointA:{x:T*l,y:M*g},bodyB:_,pointB:{x:S*v,y:A*p}},b=c.extend(x,m);a.addConstraint(h,o.create(b))}return h.label+=" Chain",h},n.mesh=function(h,l,g,v,p){var m=h.bodies,y,w,E,_,M;for(y=0;y<g;y++){for(w=1;w<l;w++)E=m[w-1+y*l],_=m[w+y*l],a.addConstraint(h,o.create(c.extend({bodyA:E,bodyB:_},p)));if(y>0)for(w=0;w<l;w++)E=m[w+(y-1)*l],_=m[w+y*l],a.addConstraint(h,o.create(c.extend({bodyA:E,bodyB:_},p))),v&&w>0&&(M=m[w-1+(y-1)*l],a.addConstraint(h,o.create(c.extend({bodyA:M,bodyB:_},p)))),v&&w<l-1&&(M=m[w+1+(y-1)*l],a.addConstraint(h,o.create(c.extend({bodyA:M,bodyB:_},p))))}return h.label+=" Mesh",h},n.pyramid=function(h,l,g,v,p,m,y){return n.stack(h,l,g,v,p,m,function(w,E,_,M,T,A){var S=Math.min(v,Math.ceil(g/2)),x=T?T.bounds.max.x-T.bounds.min.x:0;if(!(M>S)){M=S-M;var b=M,C=g-1-M;if(!(_<b||_>C)){A===1&&u.translate(T,{x:(_+(g%2===1?1:-1))*x,y:0});var L=T?_*x:0;return y(h+L+_*p,E,_,M,T,A)}}})},n.newtonsCradle=function(h,l,g,v,p){for(var m=a.create({label:"Newtons Cradle"}),y=0;y<g;y++){var w=1.9,E=f.circle(h+y*(v*w),l+p,v,{inertia:1/0,restitution:1,friction:0,frictionAir:1e-4,slop:1}),_=o.create({pointA:{x:h+y*(v*w),y:l},bodyB:E});a.addBody(m,E),a.addConstraint(m,_)}return m},d(n,"newtonsCradle","Composites.newtonsCradle ➤ moved to newtonsCradle example"),n.car=function(h,l,g,v,p){var m=u.nextGroup(!0),y=20,w=-g*.5+y,E=g*.5-y,_=0,M=a.create({label:"Car"}),T=f.rectangle(h,l,g,v,{collisionFilter:{group:m},chamfer:{radius:v*.5},density:2e-4}),A=f.circle(h+w,l+_,p,{collisionFilter:{group:m},friction:.8}),S=f.circle(h+E,l+_,p,{collisionFilter:{group:m},friction:.8}),x=o.create({bodyB:T,pointB:{x:w,y:_},bodyA:A,stiffness:1,length:0}),b=o.create({bodyB:T,pointB:{x:E,y:_},bodyA:S,stiffness:1,length:0});return a.addBody(M,T),a.addBody(M,A),a.addBody(M,S),a.addConstraint(M,x),a.addConstraint(M,b),M},d(n,"car","Composites.car ➤ moved to car example"),n.softBody=function(h,l,g,v,p,m,y,w,E,_){E=c.extend({inertia:1/0},E),_=c.extend({stiffness:.2,render:{type:"line",anchors:!1}},_);var M=n.stack(h,l,g,v,p,m,function(T,A){return f.circle(T,A,w,E)});return n.mesh(M,g,v,y,_),M.label="Soft Body",M},d(n,"softBody","Composites.softBody ➤ moved to softBody and cloth examples")})()}),(function(t,i,r){var n={};t.exports=n;var a=r(9),o=r(0),c=o.deprecated;(function(){n.create=function(u){var f={buckets:{},pairs:{},pairsList:[],bucketWidth:48,bucketHeight:48};return o.extend(f,u)},n.update=function(u,f,d,h){var l,g,v,p=d.world,m=u.buckets,y,w,E=!1;for(l=0;l<f.length;l++){var _=f[l];if(!(_.isSleeping&&!h)&&!(p.bounds&&(_.bounds.max.x<p.bounds.min.x||_.bounds.min.x>p.bounds.max.x||_.bounds.max.y<p.bounds.min.y||_.bounds.min.y>p.bounds.max.y))){var M=n._getRegion(u,_);if(!_.region||M.id!==_.region.id||h){(!_.region||h)&&(_.region=M);var T=n._regionUnion(M,_.region);for(g=T.startCol;g<=T.endCol;g++)for(v=T.startRow;v<=T.endRow;v++){w=n._getBucketId(g,v),y=m[w];var A=g>=M.startCol&&g<=M.endCol&&v>=M.startRow&&v<=M.endRow,S=g>=_.region.startCol&&g<=_.region.endCol&&v>=_.region.startRow&&v<=_.region.endRow;!A&&S&&S&&y&&n._bucketRemoveBody(u,y,_),(_.region===M||A&&!S||h)&&(y||(y=n._createBucket(m,w)),n._bucketAddBody(u,y,_))}_.region=M,E=!0}}}E&&(u.pairsList=n._createActivePairsList(u))},c(n,"update","Grid.update ➤ replaced by Matter.Detector"),n.clear=function(u){u.buckets={},u.pairs={},u.pairsList=[]},c(n,"clear","Grid.clear ➤ replaced by Matter.Detector"),n._regionUnion=function(u,f){var d=Math.min(u.startCol,f.startCol),h=Math.max(u.endCol,f.endCol),l=Math.min(u.startRow,f.startRow),g=Math.max(u.endRow,f.endRow);return n._createRegion(d,h,l,g)},n._getRegion=function(u,f){var d=f.bounds,h=Math.floor(d.min.x/u.bucketWidth),l=Math.floor(d.max.x/u.bucketWidth),g=Math.floor(d.min.y/u.bucketHeight),v=Math.floor(d.max.y/u.bucketHeight);return n._createRegion(h,l,g,v)},n._createRegion=function(u,f,d,h){return{id:u+","+f+","+d+","+h,startCol:u,endCol:f,startRow:d,endRow:h}},n._getBucketId=function(u,f){return"C"+u+"R"+f},n._createBucket=function(u,f){var d=u[f]=[];return d},n._bucketAddBody=function(u,f,d){var h=u.pairs,l=a.id,g=f.length,v;for(v=0;v<g;v++){var p=f[v];if(!(d.id===p.id||d.isStatic&&p.isStatic)){var m=l(d,p),y=h[m];y?y[2]+=1:h[m]=[d,p,1]}}f.push(d)},n._bucketRemoveBody=function(u,f,d){var h=u.pairs,l=a.id,g;f.splice(o.indexOf(f,d),1);var v=f.length;for(g=0;g<v;g++){var p=h[l(d,f[g])];p&&(p[2]-=1)}},n._createActivePairsList=function(u){var f,d=u.pairs,h=o.keys(d),l=h.length,g=[],v;for(v=0;v<l;v++)f=d[h[v]],f[2]>0?g.push(f):delete d[h[v]];return g}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(3),o=r(7),c=r(14),u=r(5),f=r(13),d=r(10),h=r(6),l=r(0),g=r(1);(function(){n.create=function(v,p){var m=(v?v.mouse:null)||(p?p.mouse:null);m||(v&&v.render&&v.render.canvas?m=c.create(v.render.canvas):p&&p.element?m=c.create(p.element):(m=c.create(),l.warn("MouseConstraint.create: options.mouse was undefined, options.element was undefined, may not function as expected")));var y=d.create({label:"Mouse Constraint",pointA:m.position,pointB:{x:0,y:0},length:.01,stiffness:.1,angularStiffness:1,render:{strokeStyle:"#90EE90",lineWidth:3}}),w={type:"mouseConstraint",mouse:m,element:null,body:null,constraint:y,collisionFilter:{category:1,mask:4294967295,group:0}},E=l.extend(w,p);return u.on(v,"beforeUpdate",function(){var _=h.allBodies(v.world);n.update(E,_),n._triggerEvents(E)}),E},n.update=function(v,p){var m=v.mouse,y=v.constraint,w=v.body;if(m.button===0){if(y.bodyB)o.set(y.bodyB,!1),y.pointA=m.position;else for(var E=0;E<p.length;E++)if(w=p[E],g.contains(w.bounds,m.position)&&f.canCollide(w.collisionFilter,v.collisionFilter))for(var _=w.parts.length>1?1:0;_<w.parts.length;_++){var M=w.parts[_];if(a.contains(M.vertices,m.position)){y.pointA=m.position,y.bodyB=v.body=w,y.pointB={x:m.position.x-w.position.x,y:m.position.y-w.position.y},y.angleB=w.angle,o.set(w,!1),u.trigger(v,"startdrag",{mouse:m,body:w});break}}}else y.bodyB=v.body=null,y.pointB=null,w&&u.trigger(v,"enddrag",{mouse:m,body:w})},n._triggerEvents=function(v){var p=v.mouse,m=p.sourceEvents;m.mousemove&&u.trigger(v,"mousemove",{mouse:p}),m.mousedown&&u.trigger(v,"mousedown",{mouse:p}),m.mouseup&&u.trigger(v,"mouseup",{mouse:p}),c.clearSourceEvents(p)}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(2),o=r(8),c=r(1),u=r(12),f=r(3);(function(){n.collides=function(d,h){for(var l=[],g=h.length,v=d.bounds,p=o.collides,m=c.overlaps,y=0;y<g;y++){var w=h[y],E=w.parts.length,_=E===1?0:1;if(m(w.bounds,v))for(var M=_;M<E;M++){var T=w.parts[M];if(m(T.bounds,v)){var A=p(T,d);if(A){l.push(A);break}}}}return l},n.ray=function(d,h,l,g){g=g||1e-100;for(var v=a.angle(h,l),p=a.magnitude(a.sub(h,l)),m=(l.x+h.x)*.5,y=(l.y+h.y)*.5,w=u.rectangle(m,y,p,g,{angle:v}),E=n.collides(w,d),_=0;_<E.length;_+=1){var M=E[_];M.body=M.bodyB=M.bodyA}return E},n.region=function(d,h,l){for(var g=[],v=0;v<d.length;v++){var p=d[v],m=c.overlaps(p.bounds,h);(m&&!l||!m&&l)&&g.push(p)}return g},n.point=function(d,h){for(var l=[],g=0;g<d.length;g++){var v=d[g];if(c.contains(v.bounds,h))for(var p=v.parts.length===1?0:1;p<v.parts.length;p++){var m=v.parts[p];if(c.contains(m.bounds,h)&&f.contains(m.vertices,h)){l.push(v);break}}}return l}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(4),o=r(0),c=r(6),u=r(1),f=r(5),d=r(2),h=r(14);(function(){var l,g;typeof window<"u"&&(l=window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.msRequestAnimationFrame||function(_){window.setTimeout(function(){_(o.now())},1e3/60)},g=window.cancelAnimationFrame||window.mozCancelAnimationFrame||window.webkitCancelAnimationFrame||window.msCancelAnimationFrame),n._goodFps=30,n._goodDelta=1e3/60,n.create=function(_){var M={engine:null,element:null,canvas:null,mouse:null,frameRequestId:null,timing:{historySize:60,delta:0,deltaHistory:[],lastTime:0,lastTimestamp:0,lastElapsed:0,timestampElapsed:0,timestampElapsedHistory:[],engineDeltaHistory:[],engineElapsedHistory:[],engineUpdatesHistory:[],elapsedHistory:[]},options:{width:800,height:600,pixelRatio:1,background:"#14151f",wireframeBackground:"#14151f",wireframeStrokeStyle:"#bbb",hasBounds:!!_.bounds,enabled:!0,wireframes:!0,showSleeping:!0,showDebug:!1,showStats:!1,showPerformance:!1,showBounds:!1,showVelocity:!1,showCollisions:!1,showSeparations:!1,showAxes:!1,showPositions:!1,showAngleIndicator:!1,showIds:!1,showVertexNumbers:!1,showConvexHulls:!1,showInternalEdges:!1,showMousePosition:!1}},T=o.extend(M,_);return T.canvas&&(T.canvas.width=T.options.width||T.canvas.width,T.canvas.height=T.options.height||T.canvas.height),T.mouse=_.mouse,T.engine=_.engine,T.canvas=T.canvas||m(T.options.width,T.options.height),T.context=T.canvas.getContext("2d"),T.textures={},T.bounds=T.bounds||{min:{x:0,y:0},max:{x:T.canvas.width,y:T.canvas.height}},T.controller=n,T.options.showBroadphase=!1,T.options.pixelRatio!==1&&n.setPixelRatio(T,T.options.pixelRatio),o.isElement(T.element)&&T.element.appendChild(T.canvas),T},n.run=function(_){(function M(T){_.frameRequestId=l(M),v(_,T),n.world(_,T),_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0),(_.options.showStats||_.options.showDebug)&&n.stats(_,_.context,T),(_.options.showPerformance||_.options.showDebug)&&n.performance(_,_.context,T),_.context.setTransform(1,0,0,1,0,0)})()},n.stop=function(_){g(_.frameRequestId)},n.setPixelRatio=function(_,M){var T=_.options,A=_.canvas;M==="auto"&&(M=y(A)),T.pixelRatio=M,A.setAttribute("data-pixel-ratio",M),A.width=T.width*M,A.height=T.height*M,A.style.width=T.width+"px",A.style.height=T.height+"px"},n.setSize=function(_,M,T){_.options.width=M,_.options.height=T,_.bounds.max.x=_.bounds.min.x+M,_.bounds.max.y=_.bounds.min.y+T,_.options.pixelRatio!==1?n.setPixelRatio(_,_.options.pixelRatio):(_.canvas.width=M,_.canvas.height=T)},n.lookAt=function(_,M,T,A){A=typeof A<"u"?A:!0,M=o.isArray(M)?M:[M],T=T||{x:0,y:0};for(var S={min:{x:1/0,y:1/0},max:{x:-1/0,y:-1/0}},x=0;x<M.length;x+=1){var b=M[x],C=b.bounds?b.bounds.min:b.min||b.position||b,L=b.bounds?b.bounds.max:b.max||b.position||b;C&&L&&(C.x<S.min.x&&(S.min.x=C.x),L.x>S.max.x&&(S.max.x=L.x),C.y<S.min.y&&(S.min.y=C.y),L.y>S.max.y&&(S.max.y=L.y))}var B=S.max.x-S.min.x+2*T.x,F=S.max.y-S.min.y+2*T.y,H=_.canvas.height,U=_.canvas.width,N=U/H,k=B/F,K=1,Q=1;k>N?Q=k/N:K=N/k,_.options.hasBounds=!0,_.bounds.min.x=S.min.x,_.bounds.max.x=S.min.x+B*K,_.bounds.min.y=S.min.y,_.bounds.max.y=S.min.y+F*Q,A&&(_.bounds.min.x+=B*.5-B*K*.5,_.bounds.max.x+=B*.5-B*K*.5,_.bounds.min.y+=F*.5-F*Q*.5,_.bounds.max.y+=F*.5-F*Q*.5),_.bounds.min.x-=T.x,_.bounds.max.x-=T.x,_.bounds.min.y-=T.y,_.bounds.max.y-=T.y,_.mouse&&(h.setScale(_.mouse,{x:(_.bounds.max.x-_.bounds.min.x)/_.canvas.width,y:(_.bounds.max.y-_.bounds.min.y)/_.canvas.height}),h.setOffset(_.mouse,_.bounds.min))},n.startViewTransform=function(_){var M=_.bounds.max.x-_.bounds.min.x,T=_.bounds.max.y-_.bounds.min.y,A=M/_.options.width,S=T/_.options.height;_.context.setTransform(_.options.pixelRatio/A,0,0,_.options.pixelRatio/S,0,0),_.context.translate(-_.bounds.min.x,-_.bounds.min.y)},n.endViewTransform=function(_){_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0)},n.world=function(_,M){var T=o.now(),A=_.engine,S=A.world,x=_.canvas,b=_.context,C=_.options,L=_.timing,B=c.allBodies(S),F=c.allConstraints(S),H=C.wireframes?C.wireframeBackground:C.background,U=[],N=[],k,K={timestamp:A.timing.timestamp};if(f.trigger(_,"beforeRender",K),_.currentBackground!==H&&E(_,H),b.globalCompositeOperation="source-in",b.fillStyle="transparent",b.fillRect(0,0,x.width,x.height),b.globalCompositeOperation="source-over",C.hasBounds){for(k=0;k<B.length;k++){var Q=B[k];u.overlaps(Q.bounds,_.bounds)&&U.push(Q)}for(k=0;k<F.length;k++){var me=F[k],Te=me.bodyA,ze=me.bodyB,De=me.pointA,X=me.pointB;Te&&(De=d.add(Te.position,me.pointA)),ze&&(X=d.add(ze.position,me.pointB)),!(!De||!X)&&(u.contains(_.bounds,De)||u.contains(_.bounds,X))&&N.push(me)}n.startViewTransform(_),_.mouse&&(h.setScale(_.mouse,{x:(_.bounds.max.x-_.bounds.min.x)/_.options.width,y:(_.bounds.max.y-_.bounds.min.y)/_.options.height}),h.setOffset(_.mouse,_.bounds.min))}else N=F,U=B,_.options.pixelRatio!==1&&_.context.setTransform(_.options.pixelRatio,0,0,_.options.pixelRatio,0,0);!C.wireframes||A.enableSleeping&&C.showSleeping?n.bodies(_,U,b):(C.showConvexHulls&&n.bodyConvexHulls(_,U,b),n.bodyWireframes(_,U,b)),C.showBounds&&n.bodyBounds(_,U,b),(C.showAxes||C.showAngleIndicator)&&n.bodyAxes(_,U,b),C.showPositions&&n.bodyPositions(_,U,b),C.showVelocity&&n.bodyVelocity(_,U,b),C.showIds&&n.bodyIds(_,U,b),C.showSeparations&&n.separations(_,A.pairs.list,b),C.showCollisions&&n.collisions(_,A.pairs.list,b),C.showVertexNumbers&&n.vertexNumbers(_,U,b),C.showMousePosition&&n.mousePosition(_,_.mouse,b),n.constraints(N,b),C.hasBounds&&n.endViewTransform(_),f.trigger(_,"afterRender",K),L.lastElapsed=o.now()-T},n.stats=function(_,M,T){for(var A=_.engine,S=A.world,x=c.allBodies(S),b=0,C=55,L=44,B=0,F=0,H=0;H<x.length;H+=1)b+=x[H].parts.length;var U={Part:b,Body:x.length,Cons:c.allConstraints(S).length,Comp:c.allComposites(S).length,Pair:A.pairs.list.length};M.fillStyle="#0e0f19",M.fillRect(B,F,C*5.5,L),M.font="12px Arial",M.textBaseline="top",M.textAlign="right";for(var N in U){var k=U[N];M.fillStyle="#aaa",M.fillText(N,B+C,F+8),M.fillStyle="#eee",M.fillText(k,B+C,F+26),B+=C}},n.performance=function(_,M){var T=_.engine,A=_.timing,S=A.deltaHistory,x=A.elapsedHistory,b=A.timestampElapsedHistory,C=A.engineDeltaHistory,L=A.engineUpdatesHistory,B=A.engineElapsedHistory,F=T.timing.lastUpdatesPerFrame,H=T.timing.lastDelta,U=p(S),N=p(x),k=p(C),K=p(L),Q=p(B),me=p(b),Te=me/U||0,ze=Math.round(U/H),De=1e3/U||0,X=4,J=12,oe=60,we=34,de=10,Ie=69;M.fillStyle="#0e0f19",M.fillRect(0,50,J*5+oe*6+22,we),n.status(M,de,Ie,oe,X,S.length,Math.round(De)+" fps",De/n._goodFps,function(qe){return S[qe]/U-1}),n.status(M,de+J+oe,Ie,oe,X,C.length,H.toFixed(2)+" dt",n._goodDelta/H,function(qe){return C[qe]/k-1}),n.status(M,de+(J+oe)*2,Ie,oe,X,L.length,F+" upf",Math.pow(o.clamp(K/ze||1,0,1),4),function(qe){return L[qe]/K-1}),n.status(M,de+(J+oe)*3,Ie,oe,X,B.length,Q.toFixed(2)+" ut",1-F*Q/n._goodFps,function(qe){return B[qe]/Q-1}),n.status(M,de+(J+oe)*4,Ie,oe,X,x.length,N.toFixed(2)+" rt",1-N/n._goodFps,function(qe){return x[qe]/N-1}),n.status(M,de+(J+oe)*5,Ie,oe,X,b.length,Te.toFixed(2)+" x",Te*Te*Te,function(qe){return(b[qe]/S[qe]/Te||0)-1})},n.status=function(_,M,T,A,S,x,b,C,L){_.strokeStyle="#888",_.fillStyle="#444",_.lineWidth=1,_.fillRect(M,T+7,A,1),_.beginPath(),_.moveTo(M,T+7-S*o.clamp(.4*L(0),-2,2));for(var B=0;B<A;B+=1)_.lineTo(M+B,T+7-(B<x?S*o.clamp(.4*L(B),-2,2):0));_.stroke(),_.fillStyle="hsl("+o.clamp(25+95*C,0,120)+",100%,60%)",_.fillRect(M,T-7,4,4),_.font="12px Arial",_.textBaseline="middle",_.textAlign="right",_.fillStyle="#eee",_.fillText(b,M+A,T-5)},n.constraints=function(_,M){for(var T=M,A=0;A<_.length;A++){var S=_[A];if(!(!S.render.visible||!S.pointA||!S.pointB)){var x=S.bodyA,b=S.bodyB,C,L;if(x?C=d.add(x.position,S.pointA):C=S.pointA,S.render.type==="pin")T.beginPath(),T.arc(C.x,C.y,3,0,2*Math.PI),T.closePath();else{if(b?L=d.add(b.position,S.pointB):L=S.pointB,T.beginPath(),T.moveTo(C.x,C.y),S.render.type==="spring")for(var B=d.sub(L,C),F=d.perp(d.normalise(B)),H=Math.ceil(o.clamp(S.length/5,12,20)),U,N=1;N<H;N+=1)U=N%2===0?1:-1,T.lineTo(C.x+B.x*(N/H)+F.x*U*4,C.y+B.y*(N/H)+F.y*U*4);T.lineTo(L.x,L.y)}S.render.lineWidth&&(T.lineWidth=S.render.lineWidth,T.strokeStyle=S.render.strokeStyle,T.stroke()),S.render.anchors&&(T.fillStyle=S.render.strokeStyle,T.beginPath(),T.arc(C.x,C.y,3,0,2*Math.PI),T.arc(L.x,L.y,3,0,2*Math.PI),T.closePath(),T.fill())}}},n.bodies=function(_,M,T){var A=T;_.engine;var S=_.options,x=S.showInternalEdges||!S.wireframes,b,C,L,B;for(L=0;L<M.length;L++)if(b=M[L],!!b.render.visible){for(B=b.parts.length>1?1:0;B<b.parts.length;B++)if(C=b.parts[B],!!C.render.visible){if(S.showSleeping&&b.isSleeping?A.globalAlpha=.5*C.render.opacity:C.render.opacity!==1&&(A.globalAlpha=C.render.opacity),C.render.sprite&&C.render.sprite.texture&&!S.wireframes){var F=C.render.sprite,H=w(_,F.texture);A.translate(C.position.x,C.position.y),A.rotate(C.angle),A.drawImage(H,H.width*-F.xOffset*F.xScale,H.height*-F.yOffset*F.yScale,H.width*F.xScale,H.height*F.yScale),A.rotate(-C.angle),A.translate(-C.position.x,-C.position.y)}else{if(C.circleRadius)A.beginPath(),A.arc(C.position.x,C.position.y,C.circleRadius,0,2*Math.PI);else{A.beginPath(),A.moveTo(C.vertices[0].x,C.vertices[0].y);for(var U=1;U<C.vertices.length;U++)!C.vertices[U-1].isInternal||x?A.lineTo(C.vertices[U].x,C.vertices[U].y):A.moveTo(C.vertices[U].x,C.vertices[U].y),C.vertices[U].isInternal&&!x&&A.moveTo(C.vertices[(U+1)%C.vertices.length].x,C.vertices[(U+1)%C.vertices.length].y);A.lineTo(C.vertices[0].x,C.vertices[0].y),A.closePath()}S.wireframes?(A.lineWidth=1,A.strokeStyle=_.options.wireframeStrokeStyle,A.stroke()):(A.fillStyle=C.render.fillStyle,C.render.lineWidth&&(A.lineWidth=C.render.lineWidth,A.strokeStyle=C.render.strokeStyle,A.stroke()),A.fill())}A.globalAlpha=1}}},n.bodyWireframes=function(_,M,T){var A=T,S=_.options.showInternalEdges,x,b,C,L,B;for(A.beginPath(),C=0;C<M.length;C++)if(x=M[C],!!x.render.visible)for(B=x.parts.length>1?1:0;B<x.parts.length;B++){for(b=x.parts[B],A.moveTo(b.vertices[0].x,b.vertices[0].y),L=1;L<b.vertices.length;L++)!b.vertices[L-1].isInternal||S?A.lineTo(b.vertices[L].x,b.vertices[L].y):A.moveTo(b.vertices[L].x,b.vertices[L].y),b.vertices[L].isInternal&&!S&&A.moveTo(b.vertices[(L+1)%b.vertices.length].x,b.vertices[(L+1)%b.vertices.length].y);A.lineTo(b.vertices[0].x,b.vertices[0].y)}A.lineWidth=1,A.strokeStyle=_.options.wireframeStrokeStyle,A.stroke()},n.bodyConvexHulls=function(_,M,T){var A=T,S,x,b;for(A.beginPath(),x=0;x<M.length;x++)if(S=M[x],!(!S.render.visible||S.parts.length===1)){for(A.moveTo(S.vertices[0].x,S.vertices[0].y),b=1;b<S.vertices.length;b++)A.lineTo(S.vertices[b].x,S.vertices[b].y);A.lineTo(S.vertices[0].x,S.vertices[0].y)}A.lineWidth=1,A.strokeStyle="rgba(255,255,255,0.2)",A.stroke()},n.vertexNumbers=function(_,M,T){var A=T,S,x,b;for(S=0;S<M.length;S++){var C=M[S].parts;for(b=C.length>1?1:0;b<C.length;b++){var L=C[b];for(x=0;x<L.vertices.length;x++)A.fillStyle="rgba(255,255,255,0.2)",A.fillText(S+"_"+x,L.position.x+(L.vertices[x].x-L.position.x)*.8,L.position.y+(L.vertices[x].y-L.position.y)*.8)}}},n.mousePosition=function(_,M,T){var A=T;A.fillStyle="rgba(255,255,255,0.8)",A.fillText(M.position.x+"  "+M.position.y,M.position.x+5,M.position.y-5)},n.bodyBounds=function(_,M,T){var A=T;_.engine;var S=_.options;A.beginPath();for(var x=0;x<M.length;x++){var b=M[x];if(b.render.visible)for(var C=M[x].parts,L=C.length>1?1:0;L<C.length;L++){var B=C[L];A.rect(B.bounds.min.x,B.bounds.min.y,B.bounds.max.x-B.bounds.min.x,B.bounds.max.y-B.bounds.min.y)}}S.wireframes?A.strokeStyle="rgba(255,255,255,0.08)":A.strokeStyle="rgba(0,0,0,0.1)",A.lineWidth=1,A.stroke()},n.bodyAxes=function(_,M,T){var A=T;_.engine;var S=_.options,x,b,C,L;for(A.beginPath(),b=0;b<M.length;b++){var B=M[b],F=B.parts;if(B.render.visible)if(S.showAxes)for(C=F.length>1?1:0;C<F.length;C++)for(x=F[C],L=0;L<x.axes.length;L++){var H=x.axes[L];A.moveTo(x.position.x,x.position.y),A.lineTo(x.position.x+H.x*20,x.position.y+H.y*20)}else for(C=F.length>1?1:0;C<F.length;C++)for(x=F[C],L=0;L<x.axes.length;L++)A.moveTo(x.position.x,x.position.y),A.lineTo((x.vertices[0].x+x.vertices[x.vertices.length-1].x)/2,(x.vertices[0].y+x.vertices[x.vertices.length-1].y)/2)}S.wireframes?(A.strokeStyle="indianred",A.lineWidth=1):(A.strokeStyle="rgba(255, 255, 255, 0.4)",A.globalCompositeOperation="overlay",A.lineWidth=2),A.stroke(),A.globalCompositeOperation="source-over"},n.bodyPositions=function(_,M,T){var A=T;_.engine;var S=_.options,x,b,C,L;for(A.beginPath(),C=0;C<M.length;C++)if(x=M[C],!!x.render.visible)for(L=0;L<x.parts.length;L++)b=x.parts[L],A.arc(b.position.x,b.position.y,3,0,2*Math.PI,!1),A.closePath();for(S.wireframes?A.fillStyle="indianred":A.fillStyle="rgba(0,0,0,0.5)",A.fill(),A.beginPath(),C=0;C<M.length;C++)x=M[C],x.render.visible&&(A.arc(x.positionPrev.x,x.positionPrev.y,2,0,2*Math.PI,!1),A.closePath());A.fillStyle="rgba(255,165,0,0.8)",A.fill()},n.bodyVelocity=function(_,M,T){var A=T;A.beginPath();for(var S=0;S<M.length;S++){var x=M[S];if(x.render.visible){var b=a.getVelocity(x);A.moveTo(x.position.x,x.position.y),A.lineTo(x.position.x+b.x,x.position.y+b.y)}}A.lineWidth=3,A.strokeStyle="cornflowerblue",A.stroke()},n.bodyIds=function(_,M,T){var A=T,S,x;for(S=0;S<M.length;S++)if(M[S].render.visible){var b=M[S].parts;for(x=b.length>1?1:0;x<b.length;x++){var C=b[x];A.font="12px Arial",A.fillStyle="rgba(255,255,255,0.5)",A.fillText(C.id,C.position.x+10,C.position.y-10)}}},n.collisions=function(_,M,T){var A=T,S=_.options,x,b,C,L;for(A.beginPath(),C=0;C<M.length;C++)if(x=M[C],!!x.isActive)for(b=x.collision,L=0;L<x.contactCount;L++){var B=x.contacts[L],F=B.vertex;A.rect(F.x-1.5,F.y-1.5,3.5,3.5)}for(S.wireframes?A.fillStyle="rgba(255,255,255,0.7)":A.fillStyle="orange",A.fill(),A.beginPath(),C=0;C<M.length;C++)if(x=M[C],!!x.isActive&&(b=x.collision,x.contactCount>0)){var H=x.contacts[0].vertex.x,U=x.contacts[0].vertex.y;x.contactCount===2&&(H=(x.contacts[0].vertex.x+x.contacts[1].vertex.x)/2,U=(x.contacts[0].vertex.y+x.contacts[1].vertex.y)/2),b.bodyB===b.supports[0].body||b.bodyA.isStatic===!0?A.moveTo(H-b.normal.x*8,U-b.normal.y*8):A.moveTo(H+b.normal.x*8,U+b.normal.y*8),A.lineTo(H,U)}S.wireframes?A.strokeStyle="rgba(255,165,0,0.7)":A.strokeStyle="orange",A.lineWidth=1,A.stroke()},n.separations=function(_,M,T){var A=T,S=_.options,x,b,C,L,B;for(A.beginPath(),B=0;B<M.length;B++)if(x=M[B],!!x.isActive){b=x.collision,C=b.bodyA,L=b.bodyB;var F=1;!L.isStatic&&!C.isStatic&&(F=.5),L.isStatic&&(F=0),A.moveTo(L.position.x,L.position.y),A.lineTo(L.position.x-b.penetration.x*F,L.position.y-b.penetration.y*F),F=1,!L.isStatic&&!C.isStatic&&(F=.5),C.isStatic&&(F=0),A.moveTo(C.position.x,C.position.y),A.lineTo(C.position.x+b.penetration.x*F,C.position.y+b.penetration.y*F)}S.wireframes?A.strokeStyle="rgba(255,165,0,0.5)":A.strokeStyle="orange",A.stroke()},n.inspector=function(_,M){_.engine;var T=_.selected,A=_.render,S=A.options,x;if(S.hasBounds){var b=A.bounds.max.x-A.bounds.min.x,C=A.bounds.max.y-A.bounds.min.y,L=b/A.options.width,B=C/A.options.height;M.scale(1/L,1/B),M.translate(-A.bounds.min.x,-A.bounds.min.y)}for(var F=0;F<T.length;F++){var H=T[F].data;switch(M.translate(.5,.5),M.lineWidth=1,M.strokeStyle="rgba(255,165,0,0.9)",M.setLineDash([1,2]),H.type){case"body":x=H.bounds,M.beginPath(),M.rect(Math.floor(x.min.x-3),Math.floor(x.min.y-3),Math.floor(x.max.x-x.min.x+6),Math.floor(x.max.y-x.min.y+6)),M.closePath(),M.stroke();break;case"constraint":var U=H.pointA;H.bodyA&&(U=H.pointB),M.beginPath(),M.arc(U.x,U.y,10,0,2*Math.PI),M.closePath(),M.stroke();break}M.setLineDash([]),M.translate(-.5,-.5)}_.selectStart!==null&&(M.translate(.5,.5),M.lineWidth=1,M.strokeStyle="rgba(255,165,0,0.6)",M.fillStyle="rgba(255,165,0,0.1)",x=_.selectBounds,M.beginPath(),M.rect(Math.floor(x.min.x),Math.floor(x.min.y),Math.floor(x.max.x-x.min.x),Math.floor(x.max.y-x.min.y)),M.closePath(),M.stroke(),M.fill(),M.translate(-.5,-.5)),S.hasBounds&&M.setTransform(1,0,0,1,0,0)};var v=function(_,M){var T=_.engine,A=_.timing,S=A.historySize,x=T.timing.timestamp;A.delta=M-A.lastTime||n._goodDelta,A.lastTime=M,A.timestampElapsed=x-A.lastTimestamp||0,A.lastTimestamp=x,A.deltaHistory.unshift(A.delta),A.deltaHistory.length=Math.min(A.deltaHistory.length,S),A.engineDeltaHistory.unshift(T.timing.lastDelta),A.engineDeltaHistory.length=Math.min(A.engineDeltaHistory.length,S),A.timestampElapsedHistory.unshift(A.timestampElapsed),A.timestampElapsedHistory.length=Math.min(A.timestampElapsedHistory.length,S),A.engineUpdatesHistory.unshift(T.timing.lastUpdatesPerFrame),A.engineUpdatesHistory.length=Math.min(A.engineUpdatesHistory.length,S),A.engineElapsedHistory.unshift(T.timing.lastElapsed),A.engineElapsedHistory.length=Math.min(A.engineElapsedHistory.length,S),A.elapsedHistory.unshift(A.lastElapsed),A.elapsedHistory.length=Math.min(A.elapsedHistory.length,S)},p=function(_){for(var M=0,T=0;T<_.length;T+=1)M+=_[T];return M/_.length||0},m=function(_,M){var T=document.createElement("canvas");return T.width=_,T.height=M,T.oncontextmenu=function(){return!1},T.onselectstart=function(){return!1},T},y=function(_){var M=_.getContext("2d"),T=window.devicePixelRatio||1,A=M.webkitBackingStorePixelRatio||M.mozBackingStorePixelRatio||M.msBackingStorePixelRatio||M.oBackingStorePixelRatio||M.backingStorePixelRatio||1;return T/A},w=function(_,M){var T=_.textures[M];return T||(T=_.textures[M]=new Image,T.src=M,T)},E=function(_,M){var T=M;/(jpg|gif|png)$/.test(M)&&(T="url("+M+")"),_.canvas.style.background=T,_.canvas.style.backgroundSize="contain",_.currentBackground=M}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(5),o=r(17),c=r(0);(function(){n._maxFrameDelta=1e3/15,n._frameDeltaFallback=1e3/60,n._timeBufferMargin=1.5,n._elapsedNextEstimate=1,n._smoothingLowerBound=.1,n._smoothingUpperBound=.9,n.create=function(f){var d={delta:16.666666666666668,frameDelta:null,frameDeltaSmoothing:!0,frameDeltaSnapping:!0,frameDeltaHistory:[],frameDeltaHistorySize:100,frameRequestId:null,timeBuffer:0,timeLastTick:null,maxUpdates:null,maxFrameTime:33.333333333333336,lastUpdatesDeferred:0,enabled:!0},h=c.extend(d,f);return h.fps=0,h},n.run=function(f,d){return f.timeBuffer=n._frameDeltaFallback,(function h(l){f.frameRequestId=n._onNextFrame(f,h),l&&f.enabled&&n.tick(f,d,l)})(),f},n.tick=function(f,d,h){var l=c.now(),g=f.delta,v=0,p=h-f.timeLastTick;if((!p||!f.timeLastTick||p>Math.max(n._maxFrameDelta,f.maxFrameTime))&&(p=f.frameDelta||n._frameDeltaFallback),f.frameDeltaSmoothing){f.frameDeltaHistory.push(p),f.frameDeltaHistory=f.frameDeltaHistory.slice(-f.frameDeltaHistorySize);var m=f.frameDeltaHistory.slice(0).sort(),y=f.frameDeltaHistory.slice(m.length*n._smoothingLowerBound,m.length*n._smoothingUpperBound),w=u(y);p=w||p}f.frameDeltaSnapping&&(p=1e3/Math.round(1e3/p)),f.frameDelta=p,f.timeLastTick=h,f.timeBuffer+=f.frameDelta,f.timeBuffer=c.clamp(f.timeBuffer,0,f.frameDelta+g*n._timeBufferMargin),f.lastUpdatesDeferred=0;var E=f.maxUpdates||Math.ceil(f.maxFrameTime/g),_={timestamp:d.timing.timestamp};a.trigger(f,"beforeTick",_),a.trigger(f,"tick",_);for(var M=c.now();g>0&&f.timeBuffer>=g*n._timeBufferMargin;){a.trigger(f,"beforeUpdate",_),o.update(d,g),a.trigger(f,"afterUpdate",_),f.timeBuffer-=g,v+=1;var T=c.now()-l,A=c.now()-M,S=T+n._elapsedNextEstimate*A/v;if(v>=E||S>f.maxFrameTime){f.lastUpdatesDeferred=Math.round(Math.max(0,f.timeBuffer/g-n._timeBufferMargin));break}}d.timing.lastUpdatesPerFrame=v,a.trigger(f,"afterTick",_),f.frameDeltaHistory.length>=100&&(f.lastUpdatesDeferred&&Math.round(f.frameDelta/g)>E?c.warnOnce("Matter.Runner: runner reached runner.maxUpdates, see docs."):f.lastUpdatesDeferred&&c.warnOnce("Matter.Runner: runner reached runner.maxFrameTime, see docs."),typeof f.isFixed<"u"&&c.warnOnce("Matter.Runner: runner.isFixed is now redundant, see docs."),(f.deltaMin||f.deltaMax)&&c.warnOnce("Matter.Runner: runner.deltaMin and runner.deltaMax were removed, see docs."),f.fps!==0&&c.warnOnce("Matter.Runner: runner.fps was replaced by runner.delta, see docs."))},n.stop=function(f){n._cancelNextFrame(f)},n._onNextFrame=function(f,d){if(typeof window<"u"&&window.requestAnimationFrame)f.frameRequestId=window.requestAnimationFrame(d);else throw new Error("Matter.Runner: missing required global window.requestAnimationFrame.");return f.frameRequestId},n._cancelNextFrame=function(f){if(typeof window<"u"&&window.cancelAnimationFrame)window.cancelAnimationFrame(f.frameRequestId);else throw new Error("Matter.Runner: missing required global window.cancelAnimationFrame.")};var u=function(f){for(var d=0,h=f.length,l=0;l<h;l+=1)d+=f[l];return d/h||0}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(8),o=r(0),c=o.deprecated;(function(){n.collides=function(u,f){return a.collides(u,f)},c(n,"collides","SAT.collides ➤ replaced by Collision.collides")})()}),(function(t,i,r){var n={};t.exports=n,r(1);var a=r(0);(function(){n.pathToVertices=function(o,c){typeof window<"u"&&!("SVGPathSeg"in window)&&a.warn("Svg.pathToVertices: SVGPathSeg not defined, a polyfill is required.");var u,f,d,h,l,g,v,p,m,y,w=[],E,_,M=0,T=0,A=0;c=c||15;var S=function(b,C,L){var B=L%2===1&&L>1;if(!m||b!=m.x||C!=m.y){m&&B?(E=m.x,_=m.y):(E=0,_=0);var F={x:E+b,y:_+C};(B||!m)&&(m=F),w.push(F),T=E+b,A=_+C}},x=function(b){var C=b.pathSegTypeAsLetter.toUpperCase();if(C!=="Z"){switch(C){case"M":case"L":case"T":case"C":case"S":case"Q":T=b.x,A=b.y;break;case"H":T=b.x;break;case"V":A=b.y;break}S(T,A,b.pathSegType)}};for(n._svgPathToAbsolute(o),d=o.getTotalLength(),g=[],u=0;u<o.pathSegList.numberOfItems;u+=1)g.push(o.pathSegList.getItem(u));for(v=g.concat();M<d;){if(y=o.getPathSegAtLength(M),l=g[y],l!=p){for(;v.length&&v[0]!=l;)x(v.shift());p=l}switch(l.pathSegTypeAsLetter.toUpperCase()){case"C":case"T":case"S":case"Q":case"A":h=o.getPointAtLength(M),S(h.x,h.y,0);break}M+=c}for(u=0,f=v.length;u<f;++u)x(v[u]);return w},n._svgPathToAbsolute=function(o){for(var c,u,f,d,h,l,g=o.pathSegList,v=0,p=0,m=g.numberOfItems,y=0;y<m;++y){var w=g.getItem(y),E=w.pathSegTypeAsLetter;if(/[MLHVCSQTA]/.test(E))"x"in w&&(v=w.x),"y"in w&&(p=w.y);else switch("x1"in w&&(f=v+w.x1),"x2"in w&&(h=v+w.x2),"y1"in w&&(d=p+w.y1),"y2"in w&&(l=p+w.y2),"x"in w&&(v+=w.x),"y"in w&&(p+=w.y),E){case"m":g.replaceItem(o.createSVGPathSegMovetoAbs(v,p),y);break;case"l":g.replaceItem(o.createSVGPathSegLinetoAbs(v,p),y);break;case"h":g.replaceItem(o.createSVGPathSegLinetoHorizontalAbs(v),y);break;case"v":g.replaceItem(o.createSVGPathSegLinetoVerticalAbs(p),y);break;case"c":g.replaceItem(o.createSVGPathSegCurvetoCubicAbs(v,p,f,d,h,l),y);break;case"s":g.replaceItem(o.createSVGPathSegCurvetoCubicSmoothAbs(v,p,h,l),y);break;case"q":g.replaceItem(o.createSVGPathSegCurvetoQuadraticAbs(v,p,f,d),y);break;case"t":g.replaceItem(o.createSVGPathSegCurvetoQuadraticSmoothAbs(v,p),y);break;case"a":g.replaceItem(o.createSVGPathSegArcAbs(v,p,w.r1,w.r2,w.angle,w.largeArcFlag,w.sweepFlag),y);break;case"z":case"Z":v=c,p=u;break}(E=="M"||E=="m")&&(c=v,u=p)}}})()}),(function(t,i,r){var n={};t.exports=n;var a=r(6);r(0),(function(){n.create=a.create,n.add=a.add,n.remove=a.remove,n.clear=a.clear,n.addComposite=a.addComposite,n.addBody=a.addBody,n.addConstraint=a.addConstraint})()})])})})(Tr)),Tr.exports}var Ln=Gl();const kl=Hl(Ln),{Bodies:qa,Composite:Ka,Engine:Wl}=kl,Nn=580,Rs=[{ammo:[2,1,1],towers:[[900,[[2,3]]]]},{ammo:[1,2,2],towers:[[962,[[3,4],[4,3]]]]},{ammo:[2,3,1],towers:[[725,[[2,3]]],[1010,[[4,4],[3,5]]]]},{ammo:[3,2,2,1],towers:[[704,[[5,4],[3,4]]],[1060,[[6,5],[4,5]]]]},{ammo:[2,3,1,3,2],towers:[[688,[[4,5]]],[1010,[[6,5],[5,4],[6,5]]]]}];function Xl(s){const e=Wl.create({positionIterations:10,velocityIterations:8}),t=[];Ka.add(e.world,qa.rectangle(600,Nn+50,2400,100,{isStatic:!0}));function i(r,n,a,o,c,u=!1){const f=qa.rectangle(r,n,a,o,{friction:.65,frictionAir:.012});Ka.add(e.world,f),t.push({body:f,hp:c,roof:u,start:n,fallen:!1})}for(const[r,n]of Rs[s].towers){let a=Nn;n.forEach((o,c)=>{o.forEach((u,f)=>i(r+(f-.5)*140,a-35,70,70,u)),i(r,a-98,224,56,0,c===n.length-1),a-=126})}return{engine:e,blocks:t}}function Yl({body:s,start:e}){return s.position.y>e+32||Math.abs(s.angle)>.3}const ql="/games/wobble-worlds/assets/breath-BGvU5wnl.webp",Kl="/games/wobble-worlds/assets/valley-DwtrLu_T.webp",Ko=new Image;Ko.src=ql;const Zl=[[11,0,395,381],[438,0,377,381],[842,0,409,383],[24,429,358,353],[414,529,424,147],[867,428,365,355],[15,805,381,417],[443,794,335,432],[829,883,422,248]],kr={x:337,y:442};function $l(s,e,t){const i=document.createElement("canvas");i.style.cssText="position:absolute;inset:0;width:100%;height:100%;background:center / 100% 100% no-repeat url("+Kl+")",document.body.insertBefore(i,document.querySelector("nav"));const r=i.getContext("2d"),{blocks:n,engine:a}=Xl(s),o=Rs[s].ammo.slice();let c=0,u,f,d,h=0,l=-10,g=0,v=0,p=!1,m=1,y=0,w=0;const E=[],_=[];function M(U,N,k,K,Q){const[me,Te,ze,De]=Zl[U];r.drawImage(Ko,me,Te,ze,De,N-K/2,k-Q/2,K,Q)}function T(U,N,k,K,Q="white"){r.font="1000 "+K+"px system-ui",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.strokeStyle="#422044",r.lineWidth=K*.19,r.strokeText(String(U),N,k),r.fillStyle=Q,r.fillText(String(U),N,k)}function A(U,N,k){r.save(),r.translate(U,N),r.scale(k,14);const K=r.createRadialGradient(0,0,0,0,0,1);K.addColorStop(0,"#32152488"),K.addColorStop(1,"#29162200"),r.fillStyle=K,r.fillRect(-1,-1,2,2),r.restore()}function S(U,N,k=!1){const K=k?["#ff3974","#27e2ff","#ffdb39","#ad67ff"]:["#ff6826","#ffce47","#fff7ad","#bb7032"];for(let Q=0;Q<32;Q++)E.push({x:U,y:N,vx:Math.random()*490-245,vy:-Math.random()*480,life:.45+Math.random()*.42,size:3+Math.random()*8,color:K[Q%4]})}function x(U){if(!d)return;const{x:N,y:k,power:K}=d;if(S(N,k),e(120,32),e(680,94,.045),U.hp&&(U.hp-=K,U.hp<=0)){S(N,k),Ln.Composite.remove(a.world,U.body),n.splice(n.indexOf(U),1),U.hp<0?d.power=-U.hp:d=void 0;return}Ln.Body.setVelocity(U.body,{x:1.6,y:-.45}),d=void 0}function b(U){if(h+=U,d){d.x+=d.vx*U,d.y+=d.vy*U+450*U*U,d.vy+=900*U;const N=n.find(k=>Ln.Query.point([k.body],d).length);N?x(N):(d.y>=Nn||d.x>1230)&&(S(d.x,d.y),e(155,47),d=void 0),d||(g=h+1.35)}Ln.Engine.update(a,U*1e3);for(const N of n)if(N.roof&&!N.fallen&&Yl(N)){N.fallen=!0;const{x:k,y:K}=N.body.position;S(k,K,!0),_.push({x:k,y:K-70,age:0}),e(520,1150),e(720,1400,.14)}for(const N of _)N.age+=U;for(const N of E)N.x+=N.vx*U,N.y+=N.vy*U,N.vy+=900*U,N.life-=U;!v&&!d&&(p=n.every(N=>!N.roof||N.fallen),(p||!o.length&&h>g+.7)&&(f=u=void 0,v=h,p?[392,494,587,784].forEach((N,k)=>e(N,N,.12*k)):e(330,145)))}const C=U=>600+(U-(o.length-1)/2)*110;function L(U){return{x:(U.clientX-y)/m,y:(U.clientY-w)/m}}i.onpointerdown=U=>{if(!U.isPrimary||d)return;const N=L(U);if(v){h>v+.75&&Math.abs(N.x-600)<170&&Math.abs(N.y-342)<52&&t(p&&s===4?-1:0,p?s+1:s);return}if(!o.length)return;const k=o.findIndex((K,Q)=>Math.hypot(N.x-C(Q),N.y-639)<53);if(k>=0){c=k,e(420,650);return}h<g-.65||(i.setPointerCapture(U.pointerId),f=N,u=void 0)},i.onpointermove=U=>{if(!f||!U.isPrimary)return;const N=L(U),k=f.x-N.x,K=f.y-N.y;u=k>12?{x:Math.min(1120,k*5+260),y:Math.max(-910,Math.min(365,K*5))}:void 0},i.onpointercancel=()=>{f=u=void 0},i.onpointerup=U=>{U.isPrimary&&(u&&!v&&(d={...kr,vx:u.x,vy:u.y,power:o.splice(c,1)[0]},l=h,c=0,e(110,680),e(230,52,.07)),f=u=void 0)};function B(){const U=Math.min(devicePixelRatio,2);(i.width!==Math.round(innerWidth*U)||i.height!==Math.round(innerHeight*U))&&(i.width=Math.round(innerWidth*U),i.height=Math.round(innerHeight*U)),m=Math.min(innerWidth/1200,innerHeight/700),y=(innerWidth-1200*m)/2,w=(innerHeight-700*m)*.83,r.setTransform(m*U,0,0,m*U,y*U,w*U),r.clearRect(-y/m,-w/m,innerWidth/m,innerHeight/m);for(const[k]of Rs[s].towers)A(k,Nn,170);A(219,Nn,148);const N=h-l<.39;M(N?2:u?1:0,219,461+Math.sin(h*4)*2,245,242);for(const k of n){const{position:K,angle:Q}=k.body;r.save(),r.translate(K.x,K.y),r.rotate(Q),k.hp?(M(3,0,0,72,72),T(k.hp,0,1,37)):(k.roof&&!k.fallen&&(M(6,-36,-98,142,146),M(7,63,-74-Math.abs(Math.sin(h*4))*6,78,101)),M(4,0,0,229,60)),r.restore()}for(const{x:k,y:K,age:Q}of _){Q<1.6&&(r.save(),r.translate(k-42-190*Q,K-470*Q+540*Q*Q),r.rotate(-Q*6),M(6,0,0,142,146),r.restore());const me=k+Q*250,Te=Math.min(Nn-45,K-430*Q+565*Q*Q)-Math.abs(Math.sin(Q*12))*15;M(7,me,Te,75,97)}if(u)for(let k=1;k<=264;k++){const K=k/120,Q=kr.x+u.x*K,me=kr.y+u.y*K+450*K*K;if(me>Nn||Q>1200)break;const Te=n.find(ze=>Ln.Query.point([ze.body],{x:Q,y:me}).length);if(!(!Te&&k%4!==0)&&(r.beginPath(),r.arc(Q,me,Te?11:5,0,Math.PI*2),r.fillStyle="white",r.fill(),r.strokeStyle="#4b3159aa",r.lineWidth=2,r.stroke(),Te)){const ze=o[c];if(Te.hp){const De=Math.max(ze,Te.hp),X=Math.min(ze,Te.hp);T(`${De} − ${X} = ${De-X}`,Q-90,me-72,30,"#ffec82")}break}}d&&(r.save(),r.translate(d.x,d.y),r.rotate(Math.atan2(d.vy,d.vx)),M(8,-18,0,105,63),r.restore(),T(d.power,d.x,d.y,27));for(let k=E.length-1;k>=0;k--){const K=E[k];if(K.life<0){E.splice(k,1);continue}r.save(),r.translate(K.x,K.y),r.rotate(K.life*12),r.fillStyle=K.color,r.fillRect(0,0,K.size,K.size*1.35),r.restore()}if(T("Topple the flags!",600,(innerHeight*.06-w)/m,36),l<0&&!u){const k=["Pull back to breathe fire","Tap a fireball to choose","Try both towers","Pull down for a high arc",""][s];T(k,285,309,27)}o.forEach((k,K)=>{const Q=C(K);r.beginPath(),r.arc(Q,639,44,0,Math.PI*2),r.fillStyle=K===c?"#ffcd49":"#482044c9",r.fill(),r.strokeStyle=K===c?"#fffbd9":"#ffdea6",r.lineWidth=K===c?6:3,r.stroke(),M(8,Q-5,637,85,54),T(k,Q+4,640,35)}),v&&h>v+.75&&(p&&T(o.length?o.length+" left!":"All clear!",600,253,36,"#ffec82"),r.fillStyle="#54284b",r.beginPath(),r.roundRect(430,300,340,90,44),r.fill(),r.fillStyle="#ffcb42",r.beginPath(),r.roundRect(430,292,340,90,44),r.fill(),T(p?s===4?"Islands  ★":"Next castle  ›":"Try again  ↻",600,338,36))}let F=performance.now(),H=0;return{frame(U){for(H+=Math.min(.08,(U-F)/1e3),F=U;H>=1/120;)b(1/120),H-=1/120;B()},stop(){i.remove(),Ln.Engine.clear(a)}}}const xa="180",Jl=0,Za=1,jl=2,Zo=1,Ql=2,an=3,yn=0,Et=1,on=2,xn=0,pi=1,$a=2,Ja=3,ja=4,ec=5,Fn=100,tc=101,nc=102,ic=103,rc=104,sc=200,ac=201,oc=202,lc=203,Cs=204,Ps=205,cc=206,fc=207,uc=208,hc=209,dc=210,pc=211,mc=212,gc=213,vc=214,Ds=0,Ls=1,Is=2,vi=3,Us=4,Ns=5,Fs=6,Os=7,$o=0,_c=1,xc=2,Sn=0,Sc=1,Mc=2,yc=3,Ec=4,Tc=5,Ac=6,wc=7,Jo=300,_i=301,xi=302,Bs=303,zs=304,Fr=306,Hs=1e3,zn=1001,Vs=1002,Gt=1003,bc=1004,er=1005,zt=1006,Wr=1007,Hn=1008,Jt=1009,jo=1010,Qo=1011,Hi=1012,Sa=1013,Wn=1014,ln=1015,Ki=1016,Ma=1017,ya=1018,Vi=1020,el=35902,tl=35899,nl=1021,il=1022,Ht=1023,Gi=1026,ki=1027,rl=1028,Ea=1029,sl=1030,Ta=1031,Aa=1033,Ar=33776,wr=33777,br=33778,Rr=33779,Gs=35840,ks=35841,Ws=35842,Xs=35843,Ys=36196,qs=37492,Ks=37496,Zs=37808,$s=37809,Js=37810,js=37811,Qs=37812,ea=37813,ta=37814,na=37815,ia=37816,ra=37817,sa=37818,aa=37819,oa=37820,la=37821,ca=36492,fa=36494,ua=36495,ha=36283,da=36284,pa=36285,ma=36286,Rc=3200,Cc=3201,al=0,Pc=1,vn="",yt="srgb",Si="srgb-linear",Dr="linear",Je="srgb",Kn=7680,Qa=519,Dc=512,Lc=513,Ic=514,ol=515,Uc=516,Nc=517,Fc=518,Oc=519,ga=35044,eo="300 es",Kt=2e3,Lr=2001;class yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let n=0,a=r.length;n<a;n++)r[n].call(this,e);e.target=null}}}const mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xr=Math.PI/180,va=180/Math.PI;function Mn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mt[s&255]+mt[s>>8&255]+mt[s>>16&255]+mt[s>>24&255]+"-"+mt[e&255]+mt[e>>8&255]+"-"+mt[e>>16&15|64]+mt[e>>24&255]+"-"+mt[t&63|128]+mt[t>>8&255]+"-"+mt[t>>16&255]+mt[t>>24&255]+mt[i&255]+mt[i>>8&255]+mt[i>>16&255]+mt[i>>24&255]).toLowerCase()}function ke(s,e,t){return Math.max(e,Math.min(t,s))}function Bc(s,e){return(s%e+e)%e}function Yr(s,e,t){return(1-t)*s+t*e}function Yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function je(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return this.x=n*i-a*r+e.x,this.y=n*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,a,o){let c=i[r+0],u=i[r+1],f=i[r+2],d=i[r+3];const h=n[a+0],l=n[a+1],g=n[a+2],v=n[a+3];if(o===0){e[t+0]=c,e[t+1]=u,e[t+2]=f,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=l,e[t+2]=g,e[t+3]=v;return}if(d!==v||c!==h||u!==l||f!==g){let p=1-o;const m=c*h+u*l+f*g+d*v,y=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const _=Math.sqrt(w),M=Math.atan2(_,m*y);p=Math.sin(p*M)/_,o=Math.sin(o*M)/_}const E=o*y;if(c=c*p+h*E,u=u*p+l*E,f=f*p+g*E,d=d*p+v*E,p===1-o){const _=1/Math.sqrt(c*c+u*u+f*f+d*d);c*=_,u*=_,f*=_,d*=_}}e[t]=c,e[t+1]=u,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,n,a){const o=i[r],c=i[r+1],u=i[r+2],f=i[r+3],d=n[a],h=n[a+1],l=n[a+2],g=n[a+3];return e[t]=o*g+f*d+c*l-u*h,e[t+1]=c*g+f*h+u*d-o*l,e[t+2]=u*g+f*l+o*h-c*d,e[t+3]=f*g-o*d-c*h-u*l,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,n=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(i/2),f=o(r/2),d=o(n/2),h=c(i/2),l=c(r/2),g=c(n/2);switch(a){case"XYZ":this._x=h*f*d+u*l*g,this._y=u*l*d-h*f*g,this._z=u*f*g+h*l*d,this._w=u*f*d-h*l*g;break;case"YXZ":this._x=h*f*d+u*l*g,this._y=u*l*d-h*f*g,this._z=u*f*g-h*l*d,this._w=u*f*d+h*l*g;break;case"ZXY":this._x=h*f*d-u*l*g,this._y=u*l*d+h*f*g,this._z=u*f*g+h*l*d,this._w=u*f*d-h*l*g;break;case"ZYX":this._x=h*f*d-u*l*g,this._y=u*l*d+h*f*g,this._z=u*f*g-h*l*d,this._w=u*f*d+h*l*g;break;case"YZX":this._x=h*f*d+u*l*g,this._y=u*l*d+h*f*g,this._z=u*f*g-h*l*d,this._w=u*f*d-h*l*g;break;case"XZY":this._x=h*f*d-u*l*g,this._y=u*l*d-h*f*g,this._z=u*f*g+h*l*d,this._w=u*f*d+h*l*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],n=t[8],a=t[1],o=t[5],c=t[9],u=t[2],f=t[6],d=t[10],h=i+o+d;if(h>0){const l=.5/Math.sqrt(h+1);this._w=.25/l,this._x=(f-c)*l,this._y=(n-u)*l,this._z=(a-r)*l}else if(i>o&&i>d){const l=2*Math.sqrt(1+i-o-d);this._w=(f-c)/l,this._x=.25*l,this._y=(r+a)/l,this._z=(n+u)/l}else if(o>d){const l=2*Math.sqrt(1+o-i-d);this._w=(n-u)/l,this._x=(r+a)/l,this._y=.25*l,this._z=(c+f)/l}else{const l=2*Math.sqrt(1+d-i-o);this._w=(a-r)/l,this._x=(n+u)/l,this._y=(c+f)/l,this._z=.25*l}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,n=e._z,a=e._w,o=t._x,c=t._y,u=t._z,f=t._w;return this._x=i*f+a*o+r*u-n*c,this._y=r*f+a*c+n*o-i*u,this._z=n*f+a*u+i*c-r*o,this._w=a*f-i*o-r*c-n*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,n=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+n*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=n,this;const c=1-o*o;if(c<=Number.EPSILON){const l=1-t;return this._w=l*a+t*this._w,this._x=l*i+t*this._x,this._y=l*r+t*this._y,this._z=l*n+t*this._z,this.normalize(),this}const u=Math.sqrt(c),f=Math.atan2(u,o),d=Math.sin((1-t)*f)/u,h=Math.sin(t*f)/u;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=n*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,t=0,i=0){W.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(to.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(to.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*r,this.y=n[1]*t+n[4]*i+n[7]*r,this.z=n[2]*t+n[5]*i+n[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=e.elements,a=1/(n[3]*t+n[7]*i+n[11]*r+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*r+n[12])*a,this.y=(n[1]*t+n[5]*i+n[9]*r+n[13])*a,this.z=(n[2]*t+n[6]*i+n[10]*r+n[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,n=e.x,a=e.y,o=e.z,c=e.w,u=2*(a*r-o*i),f=2*(o*t-n*r),d=2*(n*i-a*t);return this.x=t+c*u+a*d-o*f,this.y=i+c*f+o*u-n*d,this.z=r+c*d+n*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r,this.y=n[1]*t+n[5]*i+n[9]*r,this.z=n[2]*t+n[6]*i+n[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,n=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-n*o,this.y=n*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qr.copy(this).projectOnVector(e),this.sub(qr)}reflect(e){return this.sub(qr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qr=new W,to=new Zi;class Be{constructor(e,t,i,r,n,a,o,c,u){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,a,o,c,u)}set(e,t,i,r,n,a,o,c,u){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=n,f[5]=c,f[6]=i,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,a=i[0],o=i[3],c=i[6],u=i[1],f=i[4],d=i[7],h=i[2],l=i[5],g=i[8],v=r[0],p=r[3],m=r[6],y=r[1],w=r[4],E=r[7],_=r[2],M=r[5],T=r[8];return n[0]=a*v+o*y+c*_,n[3]=a*p+o*w+c*M,n[6]=a*m+o*E+c*T,n[1]=u*v+f*y+d*_,n[4]=u*p+f*w+d*M,n[7]=u*m+f*E+d*T,n[2]=h*v+l*y+g*_,n[5]=h*p+l*w+g*M,n[8]=h*m+l*E+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8];return t*a*f-t*o*u-i*n*f+i*o*c+r*n*u-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8],d=f*a-o*u,h=o*c-f*n,l=u*n-a*c,g=t*d+i*h+r*l;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(r*u-f*i)*v,e[2]=(o*i-r*a)*v,e[3]=h*v,e[4]=(f*t-r*c)*v,e[5]=(r*n-o*t)*v,e[6]=l*v,e[7]=(i*c-u*t)*v,e[8]=(a*t-i*n)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,n,a,o){const c=Math.cos(n),u=Math.sin(n);return this.set(i*c,i*u,-i*(c*a+u*o)+a+e,-r*u,r*c,-r*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kr.makeScale(e,t)),this}rotate(e){return this.premultiply(Kr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new Be;function ll(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Wi(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zc(){const s=Wi("canvas");return s.style.display="block",s}const no={};function Xi(s){s in no||(no[s]=!0,console.warn(s))}function Hc(s,e,t){return new Promise(function(i,r){function n(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}const io=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ro=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vc(){const s={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(r,n,a){return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===Je&&(r.r=cn(r.r),r.g=cn(r.g),r.b=cn(r.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(r.r=mi(r.r),r.g=mi(r.g),r.b=mi(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vn?Dr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,a){return r.copy(this.spaces[n].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,n){return Xi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(r,n)},toWorkingColorSpace:function(r,n){return Xi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(r,n)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Si]:{primaries:e,whitePoint:i,transfer:Dr,toXYZ:io,fromXYZ:ro,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:i,transfer:Je,toXYZ:io,fromXYZ:ro,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),s}const Ye=Vc();function cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Zn;class Gc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zn===void 0&&(Zn=Wi("canvas")),Zn.width=e.width,Zn.height=e.height;const r=Zn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Zn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wi("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=cn(n[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cn(t[i]/255)*255):t[i]=cn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kc=0;class wa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kc++}),this.uuid=Mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?n.push(Zr(r[a].image)):n.push(Zr(r[a]))}else n=Zr(r);i.url=n}return t||(e.images[this.uuid]=i),i}}function Zr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wc=0;const $r=new W;class vt extends yi{constructor(e=vt.DEFAULT_IMAGE,t=vt.DEFAULT_MAPPING,i=zn,r=zn,n=zt,a=Hn,o=Ht,c=Jt,u=vt.DEFAULT_ANISOTROPY,f=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=Mn(),this.name="",this.source=new wa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=n,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($r).x}get height(){return this.source.getSize($r).y}get depth(){return this.source.getSize($r).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vt.DEFAULT_IMAGE=null;vt.DEFAULT_MAPPING=Jo;vt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,i=0,r=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,n=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*n,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*n,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*n,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,n;const c=e.elements,u=c[0],f=c[4],d=c[8],h=c[1],l=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(f-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(u+l+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(u+1)/2,E=(l+1)/2,_=(m+1)/2,M=(f+h)/4,T=(d+v)/4,A=(g+p)/4;return w>E&&w>_?w<.01?(i=0,r=.707106781,n=.707106781):(i=Math.sqrt(w),r=M/i,n=T/i):E>_?E<.01?(i=.707106781,r=0,n=.707106781):(r=Math.sqrt(E),i=M/r,n=A/r):_<.01?(i=.707106781,r=.707106781,n=0):(n=Math.sqrt(_),i=T/n,r=A/n),this.set(i,r,n,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-v)/y,this.z=(h-f)/y,this.w=Math.acos((u+l+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xc extends yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const r={width:e,height:t,depth:i.depth},n=new vt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=n.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new wa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends Xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class cl extends vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yc extends vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ut.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ut.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ut.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=n.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ut):Ut.fromBufferAttribute(n,a),Ut.applyMatrix4(e.matrixWorld),this.expandByPoint(Ut);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tr.copy(i.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}const r=e.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ut),Ut.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ri),nr.subVectors(this.max,Ri),$n.subVectors(e.a,Ri),Jn.subVectors(e.b,Ri),jn.subVectors(e.c,Ri),un.subVectors(Jn,$n),hn.subVectors(jn,Jn),wn.subVectors($n,jn);let t=[0,-un.z,un.y,0,-hn.z,hn.y,0,-wn.z,wn.y,un.z,0,-un.x,hn.z,0,-hn.x,wn.z,0,-wn.x,-un.y,un.x,0,-hn.y,hn.x,0,-wn.y,wn.x,0];return!Jr(t,$n,Jn,jn,nr)||(t=[1,0,0,0,1,0,0,0,1],!Jr(t,$n,Jn,jn,nr))?!1:(ir.crossVectors(un,hn),t=[ir.x,ir.y,ir.z],Jr(t,$n,Jn,jn,nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ut).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ut).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(en),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const en=[new W,new W,new W,new W,new W,new W,new W,new W],Ut=new W,tr=new $i,$n=new W,Jn=new W,jn=new W,un=new W,hn=new W,wn=new W,Ri=new W,nr=new W,ir=new W,bn=new W;function Jr(s,e,t,i,r){for(let n=0,a=s.length-3;n<=a;n+=3){bn.fromArray(s,n);const o=r.x*Math.abs(bn.x)+r.y*Math.abs(bn.y)+r.z*Math.abs(bn.z),c=e.dot(bn),u=t.dot(bn),f=i.dot(bn);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>o)return!1}return!0}const qc=new $i,Ci=new W,jr=new W;class ba{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):qc.setFromPoints(e).getCenter(i);let r=0;for(let n=0,a=e.length;n<a;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ci.subVectors(e,this.center);const t=Ci.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ci,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ci.copy(e.center).add(jr)),this.expandByPoint(Ci.copy(e.center).sub(jr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const tn=new W,Qr=new W,rr=new W,dn=new W,es=new W,sr=new W,ts=new W;class Kc{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tn.copy(this.origin).addScaledVector(this.direction,t),tn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Qr.copy(e).add(t).multiplyScalar(.5),rr.copy(t).sub(e).normalize(),dn.copy(this.origin).sub(Qr);const n=e.distanceTo(t)*.5,a=-this.direction.dot(rr),o=dn.dot(this.direction),c=-dn.dot(rr),u=dn.lengthSq(),f=Math.abs(1-a*a);let d,h,l,g;if(f>0)if(d=a*c-o,h=a*o-c,g=n*f,d>=0)if(h>=-g)if(h<=g){const v=1/f;d*=v,h*=v,l=d*(d+a*h+2*o)+h*(a*d+h+2*c)+u}else h=n,d=Math.max(0,-(a*h+o)),l=-d*d+h*(h+2*c)+u;else h=-n,d=Math.max(0,-(a*h+o)),l=-d*d+h*(h+2*c)+u;else h<=-g?(d=Math.max(0,-(-a*n+o)),h=d>0?-n:Math.min(Math.max(-n,-c),n),l=-d*d+h*(h+2*c)+u):h<=g?(d=0,h=Math.min(Math.max(-n,-c),n),l=h*(h+2*c)+u):(d=Math.max(0,-(a*n+o)),h=d>0?n:Math.min(Math.max(-n,-c),n),l=-d*d+h*(h+2*c)+u);else h=a>0?-n:n,d=Math.max(0,-(a*h+o)),l=-d*d+h*(h+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Qr).addScaledVector(rr,h),l}intersectSphere(e,t){tn.subVectors(e.center,this.origin);const i=tn.dot(this.direction),r=tn.dot(tn)-i*i,n=e.radius*e.radius;if(r>n)return null;const a=Math.sqrt(n-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,a,o,c;const u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),f>=0?(n=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(n=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,tn)!==null}intersectTriangle(e,t,i,r,n){es.subVectors(t,e),sr.subVectors(i,e),ts.crossVectors(es,sr);let a=this.direction.dot(ts),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dn.subVectors(this.origin,e);const c=o*this.direction.dot(sr.crossVectors(dn,sr));if(c<0)return null;const u=o*this.direction.dot(es.cross(dn));if(u<0||c+u>a)return null;const f=-o*dn.dot(ts);return f<0?null:this.at(f/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,i,r,n,a,o,c,u,f,d,h,l,g,v,p){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,n,a,o,c,u,f,d,h,l,g,v,p)}set(e,t,i,r,n,a,o,c,u,f,d,h,l,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=n,m[5]=a,m[9]=o,m[13]=c,m[2]=u,m[6]=f,m[10]=d,m[14]=h,m[3]=l,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Qn.setFromMatrixColumn(e,0).length(),n=1/Qn.setFromMatrixColumn(e,1).length(),a=1/Qn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,n=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),u=Math.sin(r),f=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){const h=a*f,l=a*d,g=o*f,v=o*d;t[0]=c*f,t[4]=-c*d,t[8]=u,t[1]=l+g*u,t[5]=h-v*u,t[9]=-o*c,t[2]=v-h*u,t[6]=g+l*u,t[10]=a*c}else if(e.order==="YXZ"){const h=c*f,l=c*d,g=u*f,v=u*d;t[0]=h+v*o,t[4]=g*o-l,t[8]=a*u,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=l*o-g,t[6]=v+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*f,l=c*d,g=u*f,v=u*d;t[0]=h-v*o,t[4]=-a*d,t[8]=g+l*o,t[1]=l+g*o,t[5]=a*f,t[9]=v-h*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*f,l=a*d,g=o*f,v=o*d;t[0]=c*f,t[4]=g*u-l,t[8]=h*u+v,t[1]=c*d,t[5]=v*u+h,t[9]=l*u-g,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,l=a*u,g=o*c,v=o*u;t[0]=c*f,t[4]=v-h*d,t[8]=g*d+l,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-u*f,t[6]=l*d+g,t[10]=h-v*d}else if(e.order==="XZY"){const h=a*c,l=a*u,g=o*c,v=o*u;t[0]=c*f,t[4]=-d,t[8]=u*f,t[1]=h*d+v,t[5]=a*f,t[9]=l*d-g,t[2]=g*d-l,t[6]=o*f,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zc,e,$c)}lookAt(e,t,i){const r=this.elements;return wt.subVectors(e,t),wt.lengthSq()===0&&(wt.z=1),wt.normalize(),pn.crossVectors(i,wt),pn.lengthSq()===0&&(Math.abs(i.z)===1?wt.x+=1e-4:wt.z+=1e-4,wt.normalize(),pn.crossVectors(i,wt)),pn.normalize(),ar.crossVectors(wt,pn),r[0]=pn.x,r[4]=ar.x,r[8]=wt.x,r[1]=pn.y,r[5]=ar.y,r[9]=wt.y,r[2]=pn.z,r[6]=ar.z,r[10]=wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,n=this.elements,a=i[0],o=i[4],c=i[8],u=i[12],f=i[1],d=i[5],h=i[9],l=i[13],g=i[2],v=i[6],p=i[10],m=i[14],y=i[3],w=i[7],E=i[11],_=i[15],M=r[0],T=r[4],A=r[8],S=r[12],x=r[1],b=r[5],C=r[9],L=r[13],B=r[2],F=r[6],H=r[10],U=r[14],N=r[3],k=r[7],K=r[11],Q=r[15];return n[0]=a*M+o*x+c*B+u*N,n[4]=a*T+o*b+c*F+u*k,n[8]=a*A+o*C+c*H+u*K,n[12]=a*S+o*L+c*U+u*Q,n[1]=f*M+d*x+h*B+l*N,n[5]=f*T+d*b+h*F+l*k,n[9]=f*A+d*C+h*H+l*K,n[13]=f*S+d*L+h*U+l*Q,n[2]=g*M+v*x+p*B+m*N,n[6]=g*T+v*b+p*F+m*k,n[10]=g*A+v*C+p*H+m*K,n[14]=g*S+v*L+p*U+m*Q,n[3]=y*M+w*x+E*B+_*N,n[7]=y*T+w*b+E*F+_*k,n[11]=y*A+w*C+E*H+_*K,n[15]=y*S+w*L+E*U+_*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],n=e[12],a=e[1],o=e[5],c=e[9],u=e[13],f=e[2],d=e[6],h=e[10],l=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+n*c*d-r*u*d-n*o*h+i*u*h+r*o*l-i*c*l)+v*(+t*c*l-t*u*h+n*a*h-r*a*l+r*u*f-n*c*f)+p*(+t*u*d-t*o*l-n*a*d+i*a*l+n*o*f-i*u*f)+m*(-r*o*f-t*c*d+t*o*h+r*a*d-i*a*h+i*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],o=e[5],c=e[6],u=e[7],f=e[8],d=e[9],h=e[10],l=e[11],g=e[12],v=e[13],p=e[14],m=e[15],y=d*p*u-v*h*u+v*c*l-o*p*l-d*c*m+o*h*m,w=g*h*u-f*p*u-g*c*l+a*p*l+f*c*m-a*h*m,E=f*v*u-g*d*u+g*o*l-a*v*l-f*o*m+a*d*m,_=g*d*c-f*v*c-g*o*h+a*v*h+f*o*p-a*d*p,M=t*y+i*w+r*E+n*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=y*T,e[1]=(v*h*n-d*p*n-v*r*l+i*p*l+d*r*m-i*h*m)*T,e[2]=(o*p*n-v*c*n+v*r*u-i*p*u-o*r*m+i*c*m)*T,e[3]=(d*c*n-o*h*n-d*r*u+i*h*u+o*r*l-i*c*l)*T,e[4]=w*T,e[5]=(f*p*n-g*h*n+g*r*l-t*p*l-f*r*m+t*h*m)*T,e[6]=(g*c*n-a*p*n-g*r*u+t*p*u+a*r*m-t*c*m)*T,e[7]=(a*h*n-f*c*n+f*r*u-t*h*u-a*r*l+t*c*l)*T,e[8]=E*T,e[9]=(g*d*n-f*v*n-g*i*l+t*v*l+f*i*m-t*d*m)*T,e[10]=(a*v*n-g*o*n+g*i*u-t*v*u-a*i*m+t*o*m)*T,e[11]=(f*o*n-a*d*n-f*i*u+t*d*u+a*i*l-t*o*l)*T,e[12]=_*T,e[13]=(f*v*r-g*d*r+g*i*h-t*v*h-f*i*p+t*d*p)*T,e[14]=(g*o*r-a*v*r-g*i*c+t*v*c+a*i*p-t*o*p)*T,e[15]=(a*d*r-f*o*r+f*i*c-t*d*c-a*i*h+t*o*h)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,n=e.z;return t[0]*=i,t[4]*=r,t[8]*=n,t[1]*=i,t[5]*=r,t[9]*=n,t[2]*=i,t[6]*=r,t[10]*=n,t[3]*=i,t[7]*=r,t[11]*=n,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),n=1-i,a=e.x,o=e.y,c=e.z,u=n*a,f=n*o;return this.set(u*a+i,u*o-r*c,u*c+r*o,0,u*o+r*c,f*o+i,f*c-r*a,0,u*c-r*o,f*c+r*a,n*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,n,a){return this.set(1,i,n,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,n=t._x,a=t._y,o=t._z,c=t._w,u=n+n,f=a+a,d=o+o,h=n*u,l=n*f,g=n*d,v=a*f,p=a*d,m=o*d,y=c*u,w=c*f,E=c*d,_=i.x,M=i.y,T=i.z;return r[0]=(1-(v+m))*_,r[1]=(l+E)*_,r[2]=(g-w)*_,r[3]=0,r[4]=(l-E)*M,r[5]=(1-(h+m))*M,r[6]=(p+y)*M,r[7]=0,r[8]=(g+w)*T,r[9]=(p-y)*T,r[10]=(1-(h+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let n=Qn.set(r[0],r[1],r[2]).length();const a=Qn.set(r[4],r[5],r[6]).length(),o=Qn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(n=-n),e.x=r[12],e.y=r[13],e.z=r[14],Nt.copy(this);const u=1/n,f=1/a,d=1/o;return Nt.elements[0]*=u,Nt.elements[1]*=u,Nt.elements[2]*=u,Nt.elements[4]*=f,Nt.elements[5]*=f,Nt.elements[6]*=f,Nt.elements[8]*=d,Nt.elements[9]*=d,Nt.elements[10]*=d,t.setFromRotationMatrix(Nt),i.x=n,i.y=a,i.z=o,this}makePerspective(e,t,i,r,n,a,o=Kt,c=!1){const u=this.elements,f=2*n/(t-e),d=2*n/(i-r),h=(t+e)/(t-e),l=(i+r)/(i-r);let g,v;if(c)g=n/(a-n),v=a*n/(a-n);else if(o===Kt)g=-(a+n)/(a-n),v=-2*a*n/(a-n);else if(o===Lr)g=-a/(a-n),v=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=l,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,n,a,o=Kt,c=!1){const u=this.elements,f=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),l=-(i+r)/(i-r);let g,v;if(c)g=1/(a-n),v=a/(a-n);else if(o===Kt)g=-2/(a-n),v=-(a+n)/(a-n);else if(o===Lr)g=-1/(a-n),v=-n/(a-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=l,u[2]=0,u[6]=0,u[10]=g,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Qn=new W,Nt=new ct,Zc=new W(0,0,0),$c=new W(1,1,1),pn=new W,ar=new W,wt=new W,so=new ct,ao=new Zi;class jt{constructor(e=0,t=0,i=0,r=jt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,n=r[0],a=r[4],o=r[8],c=r[1],u=r[5],f=r[9],d=r[2],h=r[6],l=r[10];switch(t){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,l),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,l),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,l),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,n));break;case"ZYX":this._y=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,l),this._z=Math.atan2(c,n)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,l));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-f,l),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return so.makeRotationFromQuaternion(e),this.setFromRotationMatrix(so,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ao.setFromEuler(this),this.setFromQuaternion(ao,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jt.DEFAULT_ORDER="XYZ";class fl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jc=0;const oo=new W,ei=new Zi,nn=new ct,or=new W,Pi=new W,jc=new W,Qc=new Zi,lo=new W(1,0,0),co=new W(0,1,0),fo=new W(0,0,1),uo={type:"added"},ef={type:"removed"},ti={type:"childadded",child:null},ns={type:"childremoved",child:null};class pt extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jc++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pt.DEFAULT_UP.clone();const e=new W,t=new jt,i=new Zi,r=new W(1,1,1);function n(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new Be}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.multiply(ei),this}rotateOnWorldAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.premultiply(ei),this}rotateX(e){return this.rotateOnAxis(lo,e)}rotateY(e){return this.rotateOnAxis(co,e)}rotateZ(e){return this.rotateOnAxis(fo,e)}translateOnAxis(e,t){return oo.copy(e).applyQuaternion(this.quaternion),this.position.add(oo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lo,e)}translateY(e){return this.translateOnAxis(co,e)}translateZ(e){return this.translateOnAxis(fo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?or.copy(e):or.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Pi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(Pi,or,this.up):nn.lookAt(or,Pi,this.up),this.quaternion.setFromRotationMatrix(nn),r&&(nn.extractRotation(r.matrixWorld),ei.setFromRotationMatrix(nn),this.quaternion.premultiply(ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uo),ti.child=e,this.dispatchEvent(ti),ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),ns.child=e,this.dispatchEvent(ns),ns.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uo),ti.child=e,this.dispatchEvent(ti),ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let n=0,a=r.length;n<a;n++)r[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,e,jc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pi,Qc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let n=0,a=r.length;n<a;n++)r[n].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){const d=c[u];n(e.shapes,d)}else n(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(n(e.materials,this.material[c]));r.material=o}else r.material=n(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(n(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),u=a(e.textures),f=a(e.images),d=a(e.shapes),h=a(e.skeletons),l=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),l.length>0&&(i.animations=l),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const u in o){const f=o[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}pt.DEFAULT_UP=new W(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ft=new W,rn=new W,is=new W,sn=new W,ni=new W,ii=new W,ho=new W,rs=new W,ss=new W,as=new W,os=new lt,ls=new lt,cs=new lt;class It{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ft.subVectors(e,t),r.cross(Ft);const n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(e,t,i,r,n){Ft.subVectors(r,t),rn.subVectors(i,t),is.subVectors(e,t);const a=Ft.dot(Ft),o=Ft.dot(rn),c=Ft.dot(is),u=rn.dot(rn),f=rn.dot(is),d=a*u-o*o;if(d===0)return n.set(0,0,0),null;const h=1/d,l=(u*c-o*f)*h,g=(a*f-o*c)*h;return n.set(1-l-g,g,l)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(e,t,i,r,n,a,o,c){return this.getBarycoord(e,t,i,r,sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(n,sn.x),c.addScaledVector(a,sn.y),c.addScaledVector(o,sn.z),c)}static getInterpolatedAttribute(e,t,i,r,n,a){return os.setScalar(0),ls.setScalar(0),cs.setScalar(0),os.fromBufferAttribute(e,t),ls.fromBufferAttribute(e,i),cs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(os,n.x),a.addScaledVector(ls,n.y),a.addScaledVector(cs,n.z),a}static isFrontFacing(e,t,i,r){return Ft.subVectors(i,t),rn.subVectors(e,t),Ft.cross(rn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ft.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Ft.cross(rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return It.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return It.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,n){return It.getInterpolation(e,this.a,this.b,this.c,t,i,r,n)}containsPoint(e){return It.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return It.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,n=this.c;let a,o;ni.subVectors(r,i),ii.subVectors(n,i),rs.subVectors(e,i);const c=ni.dot(rs),u=ii.dot(rs);if(c<=0&&u<=0)return t.copy(i);ss.subVectors(e,r);const f=ni.dot(ss),d=ii.dot(ss);if(f>=0&&d<=f)return t.copy(r);const h=c*d-f*u;if(h<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(ni,a);as.subVectors(e,n);const l=ni.dot(as),g=ii.dot(as);if(g>=0&&l<=g)return t.copy(n);const v=l*u-c*g;if(v<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(i).addScaledVector(ii,o);const p=f*g-l*d;if(p<=0&&d-f>=0&&l-g>=0)return ho.subVectors(n,r),o=(d-f)/(d-f+(l-g)),t.copy(r).addScaledVector(ho,o);const m=1/(p+v+h);return a=v*m,o=h*m,t.copy(i).addScaledVector(ni,a).addScaledVector(ii,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ul={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},lr={h:0,s:0,l:0};function fs(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ye.workingColorSpace){if(e=Bc(e,1),t=ke(t,0,1),i=ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=fs(a,n,e+1/3),this.g=fs(a,n,e),this.b=fs(a,n,e-1/3)}return Ye.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){const i=ul[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cn(e.r),this.g=cn(e.g),this.b=cn(e.b),this}copyLinearToSRGB(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Ye.workingToColorSpace(gt.copy(this),e),Math.round(ke(gt.r*255,0,255))*65536+Math.round(ke(gt.g*255,0,255))*256+Math.round(ke(gt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(gt.copy(this),t);const i=gt.r,r=gt.g,n=gt.b,a=Math.max(i,r,n),o=Math.min(i,r,n);let c,u;const f=(o+a)/2;if(o===a)c=0,u=0;else{const d=a-o;switch(u=f<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-n)/d+(r<n?6:0);break;case r:c=(n-i)/d+2;break;case n:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(gt.copy(this),t),e.r=gt.r,e.g=gt.g,e.b=gt.b,e}getStyle(e=yt){Ye.workingToColorSpace(gt.copy(this),e);const t=gt.r,i=gt.g,r=gt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(lr);const i=Yr(mn.h,lr.h,t),r=Yr(mn.s,lr.s,t),n=Yr(mn.l,lr.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gt=new We;We.NAMES=ul;let tf=0;class Ei extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=pi,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cs,this.blendDst=Ps,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kn,this.stencilZFail=Kn,this.stencilZPass=Kn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(i.blending=this.blending),this.side!==yn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Cs&&(i.blendSrc=this.blendSrc),this.blendDst!==Ps&&(i.blendDst=this.blendDst),this.blendEquation!==Fn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qa&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Kn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Kn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){const a=[];for(const o in n){const c=n[o];delete c.metadata,a.push(c)}return a}if(t){const n=r(e.textures),a=r(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ra extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ft=new W,cr=new Ve;let nf=0;class kt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ga,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Yt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=je(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yt(t,this.array)),t}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yt(t,this.array)),t}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yt(t,this.array)),t}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array),n=je(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ga&&(e.usage=this.usage),e}}class hl extends kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class dl extends kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Zt extends kt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let rf=0;const Pt=new ct,us=new pt,ri=new W,bt=new $i,Di=new $i,dt=new W;class fn extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ll(e)?dl:hl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new Be().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pt.makeRotationFromQuaternion(e),this.applyMatrix4(Pt),this}rotateX(e){return Pt.makeRotationX(e),this.applyMatrix4(Pt),this}rotateY(e){return Pt.makeRotationY(e),this.applyMatrix4(Pt),this}rotateZ(e){return Pt.makeRotationZ(e),this.applyMatrix4(Pt),this}translate(e,t,i){return Pt.makeTranslation(e,t,i),this.applyMatrix4(Pt),this}scale(e,t,i){return Pt.makeScale(e,t,i),this.applyMatrix4(Pt),this}lookAt(e){return us.lookAt(e),us.updateMatrix(),this.applyMatrix4(us.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ri).negate(),this.translate(ri.x,ri.y,ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,n=e.length;r<n;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const n=t[i];bt.setFromBufferAttribute(n),this.morphTargetsRelative?(dt.addVectors(this.boundingBox.min,bt.min),this.boundingBox.expandByPoint(dt),dt.addVectors(this.boundingBox.max,bt.max),this.boundingBox.expandByPoint(dt)):(this.boundingBox.expandByPoint(bt.min),this.boundingBox.expandByPoint(bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(bt.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const o=t[n];Di.setFromBufferAttribute(o),this.morphTargetsRelative?(dt.addVectors(bt.min,Di.min),bt.expandByPoint(dt),dt.addVectors(bt.max,Di.max),bt.expandByPoint(dt)):(bt.expandByPoint(Di.min),bt.expandByPoint(Di.max))}bt.getCenter(i);let r=0;for(let n=0,a=e.count;n<a;n++)dt.fromBufferAttribute(e,n),r=Math.max(r,i.distanceToSquared(dt));if(t)for(let n=0,a=t.length;n<a;n++){const o=t[n],c=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)dt.fromBufferAttribute(o,u),c&&(ri.fromBufferAttribute(e,u),dt.add(ri)),r=Math.max(r,i.distanceToSquared(dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,n=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<i.count;A++)o[A]=new W,c[A]=new W;const u=new W,f=new W,d=new W,h=new Ve,l=new Ve,g=new Ve,v=new W,p=new W;function m(A,S,x){u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,S),d.fromBufferAttribute(i,x),h.fromBufferAttribute(n,A),l.fromBufferAttribute(n,S),g.fromBufferAttribute(n,x),f.sub(u),d.sub(u),l.sub(h),g.sub(h);const b=1/(l.x*g.y-g.x*l.y);isFinite(b)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(d,-l.y).multiplyScalar(b),p.copy(d).multiplyScalar(l.x).addScaledVector(f,-g.x).multiplyScalar(b),o[A].add(v),o[S].add(v),o[x].add(v),c[A].add(p),c[S].add(p),c[x].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,S=y.length;A<S;++A){const x=y[A],b=x.start,C=x.count;for(let L=b,B=b+C;L<B;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const w=new W,E=new W,_=new W,M=new W;function T(A){_.fromBufferAttribute(r,A),M.copy(_);const S=o[A];w.copy(S),w.sub(_.multiplyScalar(_.dot(S))).normalize(),E.crossVectors(M,S);const b=E.dot(c[A])<0?-1:1;a.setXYZW(A,w.x,w.y,w.z,b)}for(let A=0,S=y.length;A<S;++A){const x=y[A],b=x.start,C=x.count;for(let L=b,B=b+C;L<B;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,l=i.count;h<l;h++)i.setXYZ(h,0,0,0);const r=new W,n=new W,a=new W,o=new W,c=new W,u=new W,f=new W,d=new W;if(e)for(let h=0,l=e.count;h<l;h+=3){const g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,g),n.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),f.subVectors(a,n),d.subVectors(r,n),f.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),u.fromBufferAttribute(i,p),o.add(f),c.add(f),u.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,l=t.count;h<l;h+=3)r.fromBufferAttribute(t,h+0),n.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,n),d.subVectors(r,n),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dt.fromBufferAttribute(e,t),dt.normalize(),e.setXYZ(t,dt.x,dt.y,dt.z)}toNonIndexed(){function e(o,c){const u=o.array,f=o.itemSize,d=o.normalized,h=new u.constructor(c.length*f);let l=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?l=c[v]*o.data.stride+o.offset:l=c[v]*f;for(let m=0;m<f;m++)h[g++]=u[l++]}return new kt(h,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],u=e(c,i);t.setAttribute(o,u)}const n=this.morphAttributes;for(const o in n){const c=[],u=n[o];for(let f=0,d=u.length;f<d;f++){const h=u[f],l=e(h,i);c.push(l)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const r={};let n=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],f=[];for(let d=0,h=u.length;d<h;d++){const l=u[d];f.push(l.toJSON(e.data))}f.length>0&&(r[c]=f,n=!0)}n&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(t))}const n=e.morphAttributes;for(const u in n){const f=[],d=n[u];for(let h=0,l=d.length;h<l;h++)f.push(d[h].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,f=a.length;u<f;u++){const d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const po=new ct,Rn=new Kc,fr=new ba,mo=new W,ur=new W,hr=new W,dr=new W,hs=new W,pr=new W,go=new W,mr=new W;class Vt extends pt{constructor(e=new fn,t=new Ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=r.length;n<a;n++){const o=r[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(n&&o){pr.set(0,0,0);for(let c=0,u=n.length;c<u;c++){const f=o[c],d=n[c];f!==0&&(hs.fromBufferAttribute(d,e),a?pr.addScaledVector(hs,f):pr.addScaledVector(hs.sub(t),f))}t.add(pr)}return t}raycast(e,t){const i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fr.copy(i.boundingSphere),fr.applyMatrix4(n),Rn.copy(e.ray).recast(e.near),!(fr.containsPoint(Rn.origin)===!1&&(Rn.intersectSphere(fr,mo)===null||Rn.origin.distanceToSquared(mo)>(e.far-e.near)**2))&&(po.copy(n).invert(),Rn.copy(e.ray).applyMatrix4(po),!(i.boundingBox!==null&&Rn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rn)))}_computeIntersections(e,t,i){let r;const n=this.geometry,a=this.material,o=n.index,c=n.attributes.position,u=n.attributes.uv,f=n.attributes.uv1,d=n.attributes.normal,h=n.groups,l=n.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],y=Math.max(p.start,l.start),w=Math.min(o.count,Math.min(p.start+p.count,l.start+l.count));for(let E=y,_=w;E<_;E+=3){const M=o.getX(E),T=o.getX(E+1),A=o.getX(E+2);r=gr(this,m,e,i,u,f,d,M,T,A),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,l.start),v=Math.min(o.count,l.start+l.count);for(let p=g,m=v;p<m;p+=3){const y=o.getX(p),w=o.getX(p+1),E=o.getX(p+2);r=gr(this,a,e,i,u,f,d,y,w,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=a[p.materialIndex],y=Math.max(p.start,l.start),w=Math.min(c.count,Math.min(p.start+p.count,l.start+l.count));for(let E=y,_=w;E<_;E+=3){const M=E,T=E+1,A=E+2;r=gr(this,m,e,i,u,f,d,M,T,A),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,l.start),v=Math.min(c.count,l.start+l.count);for(let p=g,m=v;p<m;p+=3){const y=p,w=p+1,E=p+2;r=gr(this,a,e,i,u,f,d,y,w,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function sf(s,e,t,i,r,n,a,o){let c;if(e.side===Et?c=i.intersectTriangle(a,n,r,!0,o):c=i.intersectTriangle(r,n,a,e.side===yn,o),c===null)return null;mr.copy(o),mr.applyMatrix4(s.matrixWorld);const u=t.ray.origin.distanceTo(mr);return u<t.near||u>t.far?null:{distance:u,point:mr.clone(),object:s}}function gr(s,e,t,i,r,n,a,o,c,u){s.getVertexPosition(o,ur),s.getVertexPosition(c,hr),s.getVertexPosition(u,dr);const f=sf(s,e,t,i,ur,hr,dr,go);if(f){const d=new W;It.getBarycoord(go,ur,hr,dr,d),r&&(f.uv=It.getInterpolatedAttribute(r,o,c,u,d,new Ve)),n&&(f.uv1=It.getInterpolatedAttribute(n,o,c,u,d,new Ve)),a&&(f.normal=It.getInterpolatedAttribute(a,o,c,u,d,new W),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:c,c:u,normal:new W,materialIndex:0};It.getNormal(ur,hr,dr,h.normal),f.face=h,f.barycoord=d}return f}class Ti extends fn{constructor(e=1,t=1,i=1,r=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:n,depthSegments:a};const o=this;r=Math.floor(r),n=Math.floor(n),a=Math.floor(a);const c=[],u=[],f=[],d=[];let h=0,l=0;g("z","y","x",-1,-1,i,t,e,a,n,0),g("z","y","x",1,-1,i,t,-e,a,n,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,n,4),g("x","y","z",-1,-1,e,t,-i,r,n,5),this.setIndex(c),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function g(v,p,m,y,w,E,_,M,T,A,S){const x=E/T,b=_/A,C=E/2,L=_/2,B=M/2,F=T+1,H=A+1;let U=0,N=0;const k=new W;for(let K=0;K<H;K++){const Q=K*b-L;for(let me=0;me<F;me++){const Te=me*x-C;k[v]=Te*y,k[p]=Q*w,k[m]=B,u.push(k.x,k.y,k.z),k[v]=0,k[p]=0,k[m]=M>0?1:-1,f.push(k.x,k.y,k.z),d.push(me/T),d.push(1-K/A),U+=1}}for(let K=0;K<A;K++)for(let Q=0;Q<T;Q++){const me=h+Q+F*K,Te=h+Q+F*(K+1),ze=h+(Q+1)+F*(K+1),De=h+(Q+1)+F*K;c.push(me,Te,De),c.push(Te,ze,De),N+=6}o.addGroup(l,N,S),l+=N,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mi(s){const e={};for(const t in s){e[t]={};for(const i in s[t]){const r=s[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function St(s){const e={};for(let t=0;t<s.length;t++){const i=Mi(s[t]);for(const r in i)e[r]=i[r]}return e}function af(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function pl(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}const of={clone:Mi,merge:St};var lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class En extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mi(e.uniforms),this.uniformsGroups=af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ml extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Kt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gn=new W,vo=new Ve,_o=new Ve;class Ot extends ml{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return va*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gn.x,gn.y).multiplyScalar(-e/gn.z),gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gn.x,gn.y).multiplyScalar(-e/gn.z)}getViewSize(e,t){return this.getViewBounds(e,vo,_o),t.subVectors(_o,vo)}setViewOffset(e,t,i,r,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;n+=a.offsetX*r/c,t-=a.offsetY*i/u,r*=a.width/c,i*=a.height/u}const o=this.filmOffset;o!==0&&(n+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const si=-90,ai=1;class ff extends pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ot(si,ai,e,t);r.layers=this.layers,this.add(r);const n=new Ot(si,ai,e,t);n.layers=this.layers,this.add(n);const a=new Ot(si,ai,e,t);a.layers=this.layers,this.add(a);const o=new Ot(si,ai,e,t);o.layers=this.layers,this.add(o);const c=new Ot(si,ai,e,t);c.layers=this.layers,this.add(c);const u=new Ot(si,ai,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,n,a,o,c]=t;for(const u of t)this.remove(u);if(e===Kt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[n,a,o,c,u,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),l=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(d,h,l),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class gl extends vt{constructor(e=[],t=_i,i,r,n,a,o,c,u,f){super(e,t,i,r,n,a,o,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uf extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new gl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ti(5,5,5),n=new En({name:"CubemapFromEquirect",uniforms:Mi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Et,blending:xn});n.uniforms.tEquirect.value=t;const a=new Vt(r,n),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=zt),new ff(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(n)}}class Fi extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hf={type:"move"};class ds{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,a=null;const o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(u,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=f.position.distanceTo(d.position),l=.02,g=.005;u.inputState.pinching&&h>l+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=l-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(c.matrix.fromArray(n.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,n.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(n.linearVelocity)):c.hasLinearVelocity=!1,n.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(n.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=n!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Fi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class df extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ga,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xt=new W;class Ir{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Yt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=je(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yt(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array),r=je(r,this.array),n=je(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=n,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ir(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[r+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ca extends Ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let oi;const Li=new W,li=new W,ci=new W,fi=new Ve,Ii=new Ve,vl=new ct,vr=new W,Ui=new W,_r=new W,xo=new Ve,ps=new Ve,So=new Ve;class _l extends pt{constructor(e=new Ca){if(super(),this.isSprite=!0,this.type="Sprite",oi===void 0){oi=new fn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pf(t,5);oi.setIndex([0,1,2,0,2,3]),oi.setAttribute("position",new Ir(i,3,0,!1)),oi.setAttribute("uv",new Ir(i,2,3,!1))}this.geometry=oi,this.material=e,this.center=new Ve(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),li.setFromMatrixScale(this.matrixWorld),vl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ci.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&li.multiplyScalar(-ci.z);const i=this.material.rotation;let r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));const a=this.center;xr(vr.set(-.5,-.5,0),ci,a,li,r,n),xr(Ui.set(.5,-.5,0),ci,a,li,r,n),xr(_r.set(.5,.5,0),ci,a,li,r,n),xo.set(0,0),ps.set(1,0),So.set(1,1);let o=e.ray.intersectTriangle(vr,Ui,_r,!1,Li);if(o===null&&(xr(Ui.set(-.5,.5,0),ci,a,li,r,n),ps.set(0,1),o=e.ray.intersectTriangle(vr,_r,Ui,!1,Li),o===null))return;const c=e.ray.origin.distanceTo(Li);c<e.near||c>e.far||t.push({distance:c,point:Li.clone(),uv:It.getInterpolation(Li,vr,Ui,_r,xo,ps,So,new Ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function xr(s,e,t,i,r,n){fi.subVectors(s,t).addScalar(.5).multiply(i),r!==void 0?(Ii.x=n*fi.x-r*fi.y,Ii.y=r*fi.x+n*fi.y):Ii.copy(fi),s.copy(e),s.x+=Ii.x,s.y+=Ii.y,s.applyMatrix4(vl)}const ms=new W,mf=new W,gf=new Be;class In{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ms.subVectors(i,t).cross(mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ms),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||gf.getNormalMatrix(e),r=this.coplanarPoint(ms).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cn=new ba,vf=new Ve(.5,.5),Sr=new W;class Pa{constructor(e=new In,t=new In,i=new In,r=new In,n=new In,a=new In){this.planes=[e,t,i,r,n,a]}set(e,t,i,r,n,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(n),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Kt,i=!1){const r=this.planes,n=e.elements,a=n[0],o=n[1],c=n[2],u=n[3],f=n[4],d=n[5],h=n[6],l=n[7],g=n[8],v=n[9],p=n[10],m=n[11],y=n[12],w=n[13],E=n[14],_=n[15];if(r[0].setComponents(u-a,l-f,m-g,_-y).normalize(),r[1].setComponents(u+a,l+f,m+g,_+y).normalize(),r[2].setComponents(u+o,l+d,m+v,_+w).normalize(),r[3].setComponents(u-o,l-d,m-v,_-w).normalize(),i)r[4].setComponents(c,h,p,E).normalize(),r[5].setComponents(u-c,l-h,m-p,_-E).normalize();else if(r[4].setComponents(u-c,l-h,m-p,_-E).normalize(),t===Kt)r[5].setComponents(u+c,l+h,m+p,_+E).normalize();else if(t===Lr)r[5].setComponents(c,h,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cn)}intersectsSprite(e){Cn.center.set(0,0,0);const t=vf.distanceTo(e.center);return Cn.radius=.7071067811865476+t,Cn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Sr.x=r.normal.x>0?e.max.x:e.min.x,Sr.y=r.normal.y>0?e.max.y:e.min.y,Sr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xl extends vt{constructor(e,t,i,r,n,a,o,c,u){super(e,t,i,r,n,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sl extends vt{constructor(e,t,i=Wn,r,n,a,o=Gt,c=Gt,u,f=Gi,d=1){if(f!==Gi&&f!==ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,n,a,o,c,f,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ml extends vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ji extends fn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const n=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),u=o+1,f=c+1,d=e/o,h=t/c,l=[],g=[],v=[],p=[];for(let m=0;m<f;m++){const y=m*h-a;for(let w=0;w<u;w++){const E=w*d-n;g.push(E,-y,0),v.push(0,0,1),p.push(w/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){const w=y+u*m,E=y+u*(m+1),_=y+1+u*(m+1),M=y+1+u*m;l.push(w,E,M),l.push(E,_,M)}this.setIndex(l),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.width,e.height,e.widthSegments,e.heightSegments)}}class Da extends fn{constructor(e=1,t=32,i=16,r=0,n=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:n,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let u=0;const f=[],d=new W,h=new W,l=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){const y=[],w=m/i;let E=0;m===0&&a===0?E=.5/t:m===i&&c===Math.PI&&(E=-.5/t);for(let _=0;_<=t;_++){const M=_/t;d.x=-e*Math.cos(r+M*n)*Math.sin(a+w*o),d.y=e*Math.cos(a+w*o),d.z=e*Math.sin(r+M*n)*Math.sin(a+w*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(M+E,1-w),y.push(u++)}f.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){const w=f[m][y+1],E=f[m][y],_=f[m+1][y],M=f[m+1][y+1];(m!==0||a>0)&&l.push(w,E,M),(m!==i-1||c<Math.PI)&&l.push(E,_,M)}this.setIndex(l),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(v,3)),this.setAttribute("uv",new Zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _f extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xf extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sf extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Mf{constructor(e,t,i){const r=this;let n=!1,a=0,o=0,c;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){o++,n===!1&&r.onStart!==void 0&&r.onStart(f,a,o),n=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return u.push(f,d),this},this.removeHandler=function(f){const d=u.indexOf(f);return d!==-1&&u.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=u.length;d<h;d+=2){const l=u[d],g=u[d+1];if(l.global&&(l.lastIndex=0),l.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const yf=new Mf;class La{constructor(e){this.manager=e!==void 0?e:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}La.DEFAULT_MATERIAL_NAME="__DEFAULT";const ui=new WeakMap;class Ef extends La{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const n=this,a=gs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)n.manager.itemStart(e),setTimeout(function(){t&&t(a),n.manager.itemEnd(e)},0);else{let d=ui.get(a);d===void 0&&(d=[],ui.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=Wi("img");function c(){f(),t&&t(this);const d=ui.get(this)||[];for(let h=0;h<d.length;h++){const l=d[h];l.onLoad&&l.onLoad(this)}ui.delete(this),n.manager.itemEnd(e)}function u(d){f(),r&&r(d),gs.remove(`image:${e}`);const h=ui.get(this)||[];for(let l=0;l<h.length;l++){const g=h[l];g.onError&&g.onError(d)}ui.delete(this),n.manager.itemError(e),n.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gs.add(`image:${e}`,o),n.manager.itemStart(e),o.src=e,o}}class Tf extends La{constructor(e){super(e)}load(e,t,i,r){const n=new vt,a=new Ef(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){n.image=o,n.needsUpdate=!0,t!==void 0&&t(n)},i,r),n}}class yl extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Af extends yl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const vs=new ct,Mo=new W,yo=new W;class wf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=Jt,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pa,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Mo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mo),yo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yo),t.updateMatrixWorld(),vs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vs,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ia extends ml{constructor(e=-1,t=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let n=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=u*this.view.offsetX,a=n+u*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(n,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class bf extends wf{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rf extends yl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new bf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Cf extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Eo(s,e,t,i){const r=Pf(i);switch(t){case nl:return s*e;case rl:return s*e/r.components*r.byteLength;case Ea:return s*e/r.components*r.byteLength;case sl:return s*e*2/r.components*r.byteLength;case Ta:return s*e*2/r.components*r.byteLength;case il:return s*e*3/r.components*r.byteLength;case Ht:return s*e*4/r.components*r.byteLength;case Aa:return s*e*4/r.components*r.byteLength;case Ar:case wr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case br:case Rr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ks:case Xs:return Math.max(s,16)*Math.max(e,8)/4;case Gs:case Ws:return Math.max(s,8)*Math.max(e,8)/2;case Ys:case qs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ks:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zs:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $s:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Js:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case js:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qs:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ea:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ta:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case na:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ia:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ra:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case sa:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case aa:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case oa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case la:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ca:case fa:case ua:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ha:case da:return Math.ceil(s/4)*Math.ceil(e/4)*8;case pa:case ma:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pf(s){switch(s){case Jt:case jo:return{byteLength:1,components:1};case Hi:case Qo:case Ki:return{byteLength:2,components:1};case Ma:case ya:return{byteLength:2,components:4};case Wn:case Sa:case ln:return{byteLength:4,components:1};case el:case tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xa);function El(){let s=null,e=!1,t=null,i=null;function r(n,a){t(n,a),i=s.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(r),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){s=n}}}function Df(s){const e=new WeakMap;function t(o,c){const u=o.array,f=o.usage,d=u.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,u,f),o.onUploadCallback();let l;if(u instanceof Float32Array)l=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)l=s.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?l=s.HALF_FLOAT:l=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)l=s.SHORT;else if(u instanceof Uint32Array)l=s.UNSIGNED_INT;else if(u instanceof Int32Array)l=s.INT;else if(u instanceof Int8Array)l=s.BYTE;else if(u instanceof Uint8Array)l=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)l=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:l,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,u){const f=c.array,d=c.updateRanges;if(s.bindBuffer(u,o),d.length===0)s.bufferSubData(u,0,f);else{d.sort((l,g)=>l.start-g.start);let h=0;for(let l=1;l<d.length;l++){const g=d[h],v=d[l];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let l=0,g=d.length;l<g;l++){const v=d[l];s.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,c),u.version=o.version}}return{get:r,remove:n,update:a}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bf=`#ifdef USE_AOMAP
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
#endif`,zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tu=`#define PI 3.141592653589793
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
} // validated`,nu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,iu=`vec3 transformedNormal = objectNormal;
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
#endif`,ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,au=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ou=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lu="gl_FragColor = linearToOutputTexel( gl_FragColor );",cu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fu=`#ifdef USE_ENVMAP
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
#endif`,uu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hu=`#ifdef USE_ENVMAP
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
#endif`,du=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_u=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xu=`#ifdef USE_GRADIENTMAP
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
}`,Su=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eu=`uniform bool receiveShadow;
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
#endif`,Tu=`#ifdef USE_ENVMAP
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
#endif`,Au=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cu=`PhysicalMaterial material;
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
#endif`,Pu=`struct PhysicalMaterial {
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
}`,Du=`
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
#endif`,Lu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ou=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vu=`#if defined( USE_POINTS_UV )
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
#endif`,Gu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ku=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qu=`#ifdef USE_MORPHTARGETS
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
#endif`,Ku=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$u=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ju=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ju=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eh=`#ifdef USE_NORMALMAP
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
#endif`,th=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ih=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ah=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ch=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ph=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gh=`float getShadowMask() {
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
}`,vh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_h=`#ifdef USE_SKINNING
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
#endif`,xh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sh=`#ifdef USE_SKINNING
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
#endif`,Mh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Th=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ah=`#ifdef USE_TRANSMISSION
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
#endif`,wh=`#ifdef USE_TRANSMISSION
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
#endif`,bh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ch=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ph=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Dh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lh=`uniform sampler2D t2D;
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
}`,Ih=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oh=`#include <common>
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
}`,Bh=`#if DEPTH_PACKING == 3200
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
}`,zh=`#define DISTANCE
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
}`,Hh=`#define DISTANCE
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
}`,Vh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kh=`uniform float scale;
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
}`,Wh=`uniform vec3 diffuse;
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
}`,Xh=`#include <common>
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
}`,Yh=`uniform vec3 diffuse;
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
}`,qh=`#define LAMBERT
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
}`,Kh=`#define LAMBERT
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
}`,Zh=`#define MATCAP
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
}`,$h=`#define MATCAP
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
}`,Jh=`#define NORMAL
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
}`,jh=`#define NORMAL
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
}`,Qh=`#define PHONG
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
}`,ed=`#define PHONG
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
}`,td=`#define STANDARD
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
}`,nd=`#define STANDARD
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
}`,id=`#define TOON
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
}`,rd=`#define TOON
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
}`,sd=`uniform float size;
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
}`,ad=`uniform vec3 diffuse;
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
}`,od=`#include <common>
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
}`,ld=`uniform vec3 color;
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
}`,cd=`uniform float rotation;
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
}`,fd=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Lf,alphahash_pars_fragment:If,alphamap_fragment:Uf,alphamap_pars_fragment:Nf,alphatest_fragment:Ff,alphatest_pars_fragment:Of,aomap_fragment:Bf,aomap_pars_fragment:zf,batching_pars_vertex:Hf,batching_vertex:Vf,begin_vertex:Gf,beginnormal_vertex:kf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:qf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:$f,color_fragment:Jf,color_pars_fragment:jf,color_pars_vertex:Qf,color_vertex:eu,common:tu,cube_uv_reflection_fragment:nu,defaultnormal_vertex:iu,displacementmap_pars_vertex:ru,displacementmap_vertex:su,emissivemap_fragment:au,emissivemap_pars_fragment:ou,colorspace_fragment:lu,colorspace_pars_fragment:cu,envmap_fragment:fu,envmap_common_pars_fragment:uu,envmap_pars_fragment:hu,envmap_pars_vertex:du,envmap_physical_pars_fragment:Tu,envmap_vertex:pu,fog_vertex:mu,fog_pars_vertex:gu,fog_fragment:vu,fog_pars_fragment:_u,gradientmap_pars_fragment:xu,lightmap_pars_fragment:Su,lights_lambert_fragment:Mu,lights_lambert_pars_fragment:yu,lights_pars_begin:Eu,lights_toon_fragment:Au,lights_toon_pars_fragment:wu,lights_phong_fragment:bu,lights_phong_pars_fragment:Ru,lights_physical_fragment:Cu,lights_physical_pars_fragment:Pu,lights_fragment_begin:Du,lights_fragment_maps:Lu,lights_fragment_end:Iu,logdepthbuf_fragment:Uu,logdepthbuf_pars_fragment:Nu,logdepthbuf_pars_vertex:Fu,logdepthbuf_vertex:Ou,map_fragment:Bu,map_pars_fragment:zu,map_particle_fragment:Hu,map_particle_pars_fragment:Vu,metalnessmap_fragment:Gu,metalnessmap_pars_fragment:ku,morphinstance_vertex:Wu,morphcolor_vertex:Xu,morphnormal_vertex:Yu,morphtarget_pars_vertex:qu,morphtarget_vertex:Ku,normal_fragment_begin:Zu,normal_fragment_maps:$u,normal_pars_fragment:Ju,normal_pars_vertex:ju,normal_vertex:Qu,normalmap_pars_fragment:eh,clearcoat_normal_fragment_begin:th,clearcoat_normal_fragment_maps:nh,clearcoat_pars_fragment:ih,iridescence_pars_fragment:rh,opaque_fragment:sh,packing:ah,premultiplied_alpha_fragment:oh,project_vertex:lh,dithering_fragment:ch,dithering_pars_fragment:fh,roughnessmap_fragment:uh,roughnessmap_pars_fragment:hh,shadowmap_pars_fragment:dh,shadowmap_pars_vertex:ph,shadowmap_vertex:mh,shadowmask_pars_fragment:gh,skinbase_vertex:vh,skinning_pars_vertex:_h,skinning_vertex:xh,skinnormal_vertex:Sh,specularmap_fragment:Mh,specularmap_pars_fragment:yh,tonemapping_fragment:Eh,tonemapping_pars_fragment:Th,transmission_fragment:Ah,transmission_pars_fragment:wh,uv_pars_fragment:bh,uv_pars_vertex:Rh,uv_vertex:Ch,worldpos_vertex:Ph,background_vert:Dh,background_frag:Lh,backgroundCube_vert:Ih,backgroundCube_frag:Uh,cube_vert:Nh,cube_frag:Fh,depth_vert:Oh,depth_frag:Bh,distanceRGBA_vert:zh,distanceRGBA_frag:Hh,equirect_vert:Vh,equirect_frag:Gh,linedashed_vert:kh,linedashed_frag:Wh,meshbasic_vert:Xh,meshbasic_frag:Yh,meshlambert_vert:qh,meshlambert_frag:Kh,meshmatcap_vert:Zh,meshmatcap_frag:$h,meshnormal_vert:Jh,meshnormal_frag:jh,meshphong_vert:Qh,meshphong_frag:ed,meshphysical_vert:td,meshphysical_frag:nd,meshtoon_vert:id,meshtoon_frag:rd,points_vert:sd,points_frag:ad,shadow_vert:od,shadow_frag:ld,sprite_vert:cd,sprite_frag:fd},le={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Xt={basic:{uniforms:St([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:St([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new We(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:St([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:St([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:St([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new We(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:St([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:St([le.points,le.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:St([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:St([le.common,le.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:St([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:St([le.sprite,le.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:St([le.common,le.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:St([le.lights,le.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Xt.physical={uniforms:St([Xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const Mr={r:0,b:0,g:0},Pn=new jt,ud=new ct;function hd(s,e,t,i,r,n,a){const o=new We(0);let c=n===!0?0:1,u,f,d=null,h=0,l=null;function g(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?t:e).get(E)),E}function v(w){let E=!1;const _=g(w);_===null?m(o,c):_&&_.isColor&&(m(_,1),E=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(w,E){const _=g(E);_&&(_.isCubeTexture||_.mapping===Fr)?(f===void 0&&(f=new Vt(new Ti(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Mi(Xt.backgroundCube.uniforms),vertexShader:Xt.backgroundCube.vertexShader,fragmentShader:Xt.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Pn.copy(E.backgroundRotation),Pn.x*=-1,Pn.y*=-1,Pn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Pn.y*=-1,Pn.z*=-1),f.material.uniforms.envMap.value=_,f.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ud.makeRotationFromEuler(Pn)),f.material.toneMapped=Ye.getTransfer(_.colorSpace)!==Je,(d!==_||h!==_.version||l!==s.toneMapping)&&(f.material.needsUpdate=!0,d=_,h=_.version,l=s.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(u===void 0&&(u=new Vt(new Ji(2,2),new En({name:"BackgroundMaterial",uniforms:Mi(Xt.background.uniforms),vertexShader:Xt.background.vertexShader,fragmentShader:Xt.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=_,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=Ye.getTransfer(_.colorSpace)!==Je,_.matrixAutoUpdate===!0&&_.updateMatrix(),u.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||l!==s.toneMapping)&&(u.material.needsUpdate=!0,d=_,h=_.version,l=s.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null))}function m(w,E){w.getRGB(Mr,pl(s)),i.buffers.color.setClear(Mr.r,Mr.g,Mr.b,E,a)}function y(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),c=E,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(o,c)},render:v,addToRenderList:p,dispose:y}}function dd(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},r=h(null);let n=r,a=!1;function o(x,b,C,L,B){let F=!1;const H=d(L,C,b);n!==H&&(n=H,u(n.object)),F=l(x,L,C,B),F&&g(x,L,C,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,E(x,b,C,L),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function u(x){return s.bindVertexArray(x)}function f(x){return s.deleteVertexArray(x)}function d(x,b,C){const L=C.wireframe===!0;let B=i[x.id];B===void 0&&(B={},i[x.id]=B);let F=B[b.id];F===void 0&&(F={},B[b.id]=F);let H=F[L];return H===void 0&&(H=h(c()),F[L]=H),H}function h(x){const b=[],C=[],L=[];for(let B=0;B<t;B++)b[B]=0,C[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:C,attributeDivisors:L,object:x,attributes:{},index:null}}function l(x,b,C,L){const B=n.attributes,F=b.attributes;let H=0;const U=C.getAttributes();for(const N in U)if(U[N].location>=0){const K=B[N];let Q=F[N];if(Q===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),K===void 0||K.attribute!==Q||Q&&K.data!==Q.data)return!0;H++}return n.attributesNum!==H||n.index!==L}function g(x,b,C,L){const B={},F=b.attributes;let H=0;const U=C.getAttributes();for(const N in U)if(U[N].location>=0){let K=F[N];K===void 0&&(N==="instanceMatrix"&&x.instanceMatrix&&(K=x.instanceMatrix),N==="instanceColor"&&x.instanceColor&&(K=x.instanceColor));const Q={};Q.attribute=K,K&&K.data&&(Q.data=K.data),B[N]=Q,H++}n.attributes=B,n.attributesNum=H,n.index=L}function v(){const x=n.newAttributes;for(let b=0,C=x.length;b<C;b++)x[b]=0}function p(x){m(x,0)}function m(x,b){const C=n.newAttributes,L=n.enabledAttributes,B=n.attributeDivisors;C[x]=1,L[x]===0&&(s.enableVertexAttribArray(x),L[x]=1),B[x]!==b&&(s.vertexAttribDivisor(x,b),B[x]=b)}function y(){const x=n.newAttributes,b=n.enabledAttributes;for(let C=0,L=b.length;C<L;C++)b[C]!==x[C]&&(s.disableVertexAttribArray(C),b[C]=0)}function w(x,b,C,L,B,F,H){H===!0?s.vertexAttribIPointer(x,b,C,B,F):s.vertexAttribPointer(x,b,C,L,B,F)}function E(x,b,C,L){v();const B=L.attributes,F=C.getAttributes(),H=b.defaultAttributeValues;for(const U in F){const N=F[U];if(N.location>=0){let k=B[U];if(k===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(k=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(k=x.instanceColor)),k!==void 0){const K=k.normalized,Q=k.itemSize,me=e.get(k);if(me===void 0)continue;const Te=me.buffer,ze=me.type,De=me.bytesPerElement,X=ze===s.INT||ze===s.UNSIGNED_INT||k.gpuType===Sa;if(k.isInterleavedBufferAttribute){const J=k.data,oe=J.stride,we=k.offset;if(J.isInstancedInterleavedBuffer){for(let de=0;de<N.locationSize;de++)m(N.location+de,J.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let de=0;de<N.locationSize;de++)p(N.location+de);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let de=0;de<N.locationSize;de++)w(N.location+de,Q/N.locationSize,ze,K,oe*De,(we+Q/N.locationSize*de)*De,X)}else{if(k.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)m(N.location+J,k.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let J=0;J<N.locationSize;J++)p(N.location+J);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let J=0;J<N.locationSize;J++)w(N.location+J,Q/N.locationSize,ze,K,Q*De,Q/N.locationSize*J*De,X)}}else if(H!==void 0){const K=H[U];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(N.location,K);break;case 3:s.vertexAttrib3fv(N.location,K);break;case 4:s.vertexAttrib4fv(N.location,K);break;default:s.vertexAttrib1fv(N.location,K)}}}}y()}function _(){A();for(const x in i){const b=i[x];for(const C in b){const L=b[C];for(const B in L)f(L[B].object),delete L[B];delete b[C]}delete i[x]}}function M(x){if(i[x.id]===void 0)return;const b=i[x.id];for(const C in b){const L=b[C];for(const B in L)f(L[B].object),delete L[B];delete b[C]}delete i[x.id]}function T(x){for(const b in i){const C=i[b];if(C[x.id]===void 0)continue;const L=C[x.id];for(const B in L)f(L[B].object),delete L[B];delete C[x.id]}}function A(){S(),a=!0,n!==r&&(n=r,u(n.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function pd(s,e,t){let i;function r(u){i=u}function n(u,f){s.drawArrays(i,u,f),t.update(f,i,1)}function a(u,f,d){d!==0&&(s.drawArraysInstanced(i,u,f,d),t.update(f,i,d))}function o(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,d);let l=0;for(let g=0;g<d;g++)l+=f[g];t.update(l,i,1)}function c(u,f,d,h){if(d===0)return;const l=e.get("WEBGL_multi_draw");if(l===null)for(let g=0;g<u.length;g++)a(u[g],f[g],h[g]);else{l.multiDrawArraysInstancedWEBGL(i,u,0,f,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=f[v]*h[v];t.update(g,i,1)}}this.setMode=r,this.render=n,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function md(s,e,t,i){let r;function n(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(T){return!(T!==Ht&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const A=T===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Jt&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ln&&!A)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const f=c(u);f!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),l=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:l,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:E,vertexTextures:_,maxSamples:M}}function gd(s){const e=this;let t=null,i=0,r=!1,n=!1;const a=new In,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const l=d.length!==0||h||i!==0||r;return r=h,i=d.length,l},this.beginShadows=function(){n=!0,f(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,h){t=f(d,h,0)},this.setState=function(d,h,l){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!r||g===null||g.length===0||n&&!p)n?f(null):u();else{const y=n?0:i,w=y*4;let E=m.clippingState||null;c.value=E,E=f(g,h,w,l);for(let _=0;_!==w;++_)E[_]=t[_];m.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,h,l,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=l+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,E=l;w!==v;++w,E+=4)a.copy(d[w]).applyMatrix4(y,o),a.normal.toArray(p,E),p[E+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function vd(s){let e=new WeakMap;function t(a,o){return o===Bs?a.mapping=_i:o===zs&&(a.mapping=xi),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Bs||o===zs)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const u=new uf(c.height);return u.fromEquirectangularTexture(s,a),e.set(a,u),a.addEventListener("dispose",r),t(u.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function n(){e=new WeakMap}return{get:i,dispose:n}}const di=4,To=[.125,.215,.35,.446,.526,.582],On=20,_s=new Ia,Ao=new We;let xs=null,Ss=0,Ms=0,ys=!1;const Un=(1+Math.sqrt(5))/2,hi=1/Un,wo=[new W(-Un,hi,0),new W(Un,hi,0),new W(-hi,0,Un),new W(hi,0,Un),new W(0,Un,-hi),new W(0,Un,hi),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],_d=new W;class bo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){const{size:a=256,position:o=_d}=n;xs=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),Ms=this._renderer.getActiveMipmapLevel(),ys=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Po(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Co(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xs,Ss,Ms),this._renderer.xr.enabled=ys,e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_i||e.mapping===xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xs=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),Ms=this._renderer.getActiveMipmapLevel(),ys=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:Ki,format:Ht,colorSpace:Si,depthBuffer:!1},r=Ro(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ro(e,t,i);const{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xd(n)),this._blurMaterial=Sd(n,e,t)}return r}_compileMaterial(e){const t=new Vt(this._lodPlanes[0],e);this._renderer.compile(t,_s)}_sceneToCubeUV(e,t,i,r,n){const c=new Ot(90,1,t,i),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,l=d.toneMapping;d.getClearColor(Ao),d.toneMapping=Sn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null));const v=new Ra({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),p=new Vt(new Ti,v);let m=!1;const y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,m=!0):(v.color.copy(Ao),m=!0);for(let w=0;w<6;w++){const E=w%3;E===0?(c.up.set(0,u[w],0),c.position.set(n.x,n.y,n.z),c.lookAt(n.x+f[w],n.y,n.z)):E===1?(c.up.set(0,0,u[w]),c.position.set(n.x,n.y,n.z),c.lookAt(n.x,n.y+f[w],n.z)):(c.up.set(0,u[w],0),c.position.set(n.x,n.y,n.z),c.lookAt(n.x,n.y,n.z+f[w]));const _=this._cubeSize;yr(r,E*_,w>2?_:0,_,_),d.setRenderTarget(r),m&&d.render(p,c),d.render(e,c)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=l,d.autoClear=h,e.background=y}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===_i||e.mapping===xi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Po()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Co());const n=r?this._cubemapMaterial:this._equirectMaterial,a=new Vt(this._lodPlanes[0],n),o=n.uniforms;o.envMap.value=e;const c=this._cubeSize;yr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,_s)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let n=1;n<r;n++){const a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),o=wo[(r-n-1)%wo.length];this._blur(e,n-1,n,a,o)}t.autoClear=i}_blur(e,t,i,r,n){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",n),this._halfBlur(a,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,a,o){const c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new Vt(this._lodPlanes[r],u),h=u.uniforms,l=this._sizeLods[i]-1,g=isFinite(n)?Math.PI/(2*l):2*Math.PI/(2*On-1),v=n/g,p=isFinite(n)?1+Math.floor(f*v):On;p>On&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${On}`);const m=[];let y=0;for(let T=0;T<On;++T){const A=T/v,S=Math.exp(-A*A/2);m.push(S),T===0?y+=S:T<p&&(y+=2*S)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:w}=this;h.dTheta.value=g,h.mipInt.value=w-i;const E=this._sizeLods[r],_=3*E*(r>w-di?r-w+di:0),M=4*(this._cubeSize-E);yr(t,_,M,3*E,2*E),c.setRenderTarget(t),c.render(d,_s)}}function xd(s){const e=[],t=[],i=[];let r=s;const n=s-di+1+To.length;for(let a=0;a<n;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>s-di?c=To[a-s+di-1]:a===0&&(c=0),i.push(c);const u=1/(o-2),f=-u,d=1+u,h=[f,f,d,f,d,d,f,f,d,d,f,d],l=6,g=6,v=3,p=2,m=1,y=new Float32Array(v*g*l),w=new Float32Array(p*g*l),E=new Float32Array(m*g*l);for(let M=0;M<l;M++){const T=M%3*2/3-1,A=M>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(S,v*g*M),w.set(h,p*g*M);const x=[M,M,M,M,M,M];E.set(x,m*g*M)}const _=new fn;_.setAttribute("position",new kt(y,v)),_.setAttribute("uv",new kt(w,p)),_.setAttribute("faceIndex",new kt(E,m)),e.push(_),r>di&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ro(s,e,t){const i=new Xn(s,e,t);return i.texture.mapping=Fr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yr(s,e,t,i,r){s.viewport.set(e,t,i,r),s.scissor.set(e,t,i,r)}function Sd(s,e,t){const i=new Float32Array(On),r=new W(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:On,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ua(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Co(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ua(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Po(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ua(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Ua(){return`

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
	`}function Md(s){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,u=c===Bs||c===zs,f=c===_i||c===xi;if(u||f){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new bo(s)),d=u?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const l=o.image;return u&&l&&l.height>0||f&&l&&r(l)?(t===null&&(t=new bo(s)),d=u?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",n),d.texture):null}}}return o}function r(o){let c=0;const u=6;for(let f=0;f<u;f++)o[f]!==void 0&&c++;return c===u}function n(o){const c=o.target;c.removeEventListener("dispose",n);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function yd(s){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=s.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Xi("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ed(s,e,t,i){const r={},n=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];const l=n.get(h);l&&(e.remove(l),n.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const l in h)e.update(h[l],s.ARRAY_BUFFER)}function u(d){const h=[],l=d.index,g=d.attributes.position;let v=0;if(l!==null){const y=l.array;v=l.version;for(let w=0,E=y.length;w<E;w+=3){const _=y[w+0],M=y[w+1],T=y[w+2];h.push(_,M,M,T,T,_)}}else if(g!==void 0){const y=g.array;v=g.version;for(let w=0,E=y.length/3-1;w<E;w+=3){const _=w+0,M=w+1,T=w+2;h.push(_,M,M,T,T,_)}}else return;const p=new(ll(h)?dl:hl)(h,1);p.version=v;const m=n.get(d);m&&e.remove(m),n.set(d,p)}function f(d){const h=n.get(d);if(h){const l=d.index;l!==null&&h.version<l.version&&u(d)}else u(d);return n.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function Td(s,e,t){let i;function r(h){i=h}let n,a;function o(h){n=h.type,a=h.bytesPerElement}function c(h,l){s.drawElements(i,l,n,h*a),t.update(l,i,1)}function u(h,l,g){g!==0&&(s.drawElementsInstanced(i,l,n,h*a,g),t.update(l,i,g))}function f(h,l,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,h,0,g);let p=0;for(let m=0;m<g;m++)p+=l[m];t.update(p,i,1)}function d(h,l,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)u(h[m]/a,l[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(i,l,0,n,h,0,v,0,g);let m=0;for(let y=0;y<g;y++)m+=l[y]*v[y];t.update(m,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function Ad(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(n/3);break;case s.LINES:t.lines+=o*(n/2);break;case s.LINE_STRIP:t.lines+=o*(n-1);break;case s.LINE_LOOP:t.lines+=o*n;break;case s.POINTS:t.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function wd(s,e,t){const i=new WeakMap,r=new lt;function n(a,o,c){const u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let x=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var l=x;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),v===!0&&(E=2),p===!0&&(E=3);let _=o.attributes.position.count*E,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const T=new Float32Array(_*M*4*d),A=new cl(T,_,M,d);A.type=ln,A.needsUpdate=!0;const S=E*4;for(let b=0;b<d;b++){const C=m[b],L=y[b],B=w[b],F=_*M*4*b;for(let H=0;H<C.count;H++){const U=H*S;g===!0&&(r.fromBufferAttribute(C,H),T[F+U+0]=r.x,T[F+U+1]=r.y,T[F+U+2]=r.z,T[F+U+3]=0),v===!0&&(r.fromBufferAttribute(L,H),T[F+U+4]=r.x,T[F+U+5]=r.y,T[F+U+6]=r.z,T[F+U+7]=0),p===!0&&(r.fromBufferAttribute(B,H),T[F+U+8]=r.x,T[F+U+9]=r.y,T[F+U+10]=r.z,T[F+U+11]=B.itemSize===4?r.w:1)}}h={count:d,texture:A,size:new Ve(_,M)},i.set(o,h),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<u.length;p++)g+=u[p];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",u)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:n}}function bd(s,e,t,i){let r=new WeakMap;function n(c){const u=i.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function a(){r=new WeakMap}function o(c){const u=c.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:n,dispose:a}}const Tl=new vt,Do=new Sl(1,1),Al=new cl,wl=new Yc,bl=new gl,Lo=[],Io=[],Uo=new Float32Array(16),No=new Float32Array(9),Fo=new Float32Array(4);function Ai(s,e,t){const i=s[0];if(i<=0||i>0)return s;const r=e*t;let n=Lo[r];if(n===void 0&&(n=new Float32Array(r),Lo[r]=n),e!==0){i.toArray(n,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(n,o)}return n}function ut(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function ht(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Or(s,e){let t=Io[e];t===void 0&&(t=new Int32Array(e),Io[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Rd(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Cd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2fv(this.addr,e),ht(t,e)}}function Pd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;s.uniform3fv(this.addr,e),ht(t,e)}}function Dd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4fv(this.addr,e),ht(t,e)}}function Ld(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;Fo.set(i),s.uniformMatrix2fv(this.addr,!1,Fo),ht(t,i)}}function Id(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;No.set(i),s.uniformMatrix3fv(this.addr,!1,No),ht(t,i)}}function Ud(s,e){const t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ht(t,e)}else{if(ut(t,i))return;Uo.set(i),s.uniformMatrix4fv(this.addr,!1,Uo),ht(t,i)}}function Nd(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Fd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2iv(this.addr,e),ht(t,e)}}function Od(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;s.uniform3iv(this.addr,e),ht(t,e)}}function Bd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4iv(this.addr,e),ht(t,e)}}function zd(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Hd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;s.uniform2uiv(this.addr,e),ht(t,e)}}function Vd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;s.uniform3uiv(this.addr,e),ht(t,e)}}function Gd(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;s.uniform4uiv(this.addr,e),ht(t,e)}}function kd(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r);let n;this.type===s.SAMPLER_2D_SHADOW?(Do.compareFunction=ol,n=Do):n=Tl,t.setTexture2D(e||n,r)}function Wd(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||wl,r)}function Xd(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||bl,r)}function Yd(s,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(s.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Al,r)}function qd(s){switch(s){case 5126:return Rd;case 35664:return Cd;case 35665:return Pd;case 35666:return Dd;case 35674:return Ld;case 35675:return Id;case 35676:return Ud;case 5124:case 35670:return Nd;case 35667:case 35671:return Fd;case 35668:case 35672:return Od;case 35669:case 35673:return Bd;case 5125:return zd;case 36294:return Hd;case 36295:return Vd;case 36296:return Gd;case 35678:case 36198:case 36298:case 36306:case 35682:return kd;case 35679:case 36299:case 36307:return Wd;case 35680:case 36300:case 36308:case 36293:return Xd;case 36289:case 36303:case 36311:case 36292:return Yd}}function Kd(s,e){s.uniform1fv(this.addr,e)}function Zd(s,e){const t=Ai(e,this.size,2);s.uniform2fv(this.addr,t)}function $d(s,e){const t=Ai(e,this.size,3);s.uniform3fv(this.addr,t)}function Jd(s,e){const t=Ai(e,this.size,4);s.uniform4fv(this.addr,t)}function jd(s,e){const t=Ai(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Qd(s,e){const t=Ai(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ep(s,e){const t=Ai(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function tp(s,e){s.uniform1iv(this.addr,e)}function np(s,e){s.uniform2iv(this.addr,e)}function ip(s,e){s.uniform3iv(this.addr,e)}function rp(s,e){s.uniform4iv(this.addr,e)}function sp(s,e){s.uniform1uiv(this.addr,e)}function ap(s,e){s.uniform2uiv(this.addr,e)}function op(s,e){s.uniform3uiv(this.addr,e)}function lp(s,e){s.uniform4uiv(this.addr,e)}function cp(s,e,t){const i=this.cache,r=e.length,n=Or(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Tl,n[a])}function fp(s,e,t){const i=this.cache,r=e.length,n=Or(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||wl,n[a])}function up(s,e,t){const i=this.cache,r=e.length,n=Or(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||bl,n[a])}function hp(s,e,t){const i=this.cache,r=e.length,n=Or(t,r);ut(i,n)||(s.uniform1iv(this.addr,n),ht(i,n));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Al,n[a])}function dp(s){switch(s){case 5126:return Kd;case 35664:return Zd;case 35665:return $d;case 35666:return Jd;case 35674:return jd;case 35675:return Qd;case 35676:return ep;case 5124:case 35670:return tp;case 35667:case 35671:return np;case 35668:case 35672:return ip;case 35669:case 35673:return rp;case 5125:return sp;case 36294:return ap;case 36295:return op;case 36296:return lp;case 35678:case 36198:case 36298:case 36306:case 35682:return cp;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return up;case 36289:case 36303:case 36311:case 36292:return hp}}class pp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qd(t.type)}}class mp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dp(t.type)}}class gp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let n=0,a=r.length;n!==a;++n){const o=r[n];o.setValue(e,t[o.id],i)}}}const Es=/(\w+)(\])?(\[|\.)?/g;function Oo(s,e){s.seq.push(e),s.map[e.id]=e}function vp(s,e,t){const i=s.name,r=i.length;for(Es.lastIndex=0;;){const n=Es.exec(i),a=Es.lastIndex;let o=n[1];const c=n[2]==="]",u=n[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===r){Oo(t,u===void 0?new pp(o,s,e):new mp(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new gp(o),Oo(t,d)),t=d}}}class Cr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const n=e.getActiveUniform(t,r),a=e.getUniformLocation(t,n.name);vp(n,a,this)}}setValue(e,t,i,r){const n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,a=t.length;n!==a;++n){const o=t[n],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,n=e.length;r!==n;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Bo(s,e,t){const i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}const _p=37297;let xp=0;function Sp(s,e){const t=s.split(`
`),i=[],r=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let a=r;a<n;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const zo=new Be;function Mp(s){Ye._getMatrix(zo,Ye.workingColorSpace,s);const e=`mat3( ${zo.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(s)){case Dr:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ho(s,e,t){const i=s.getShaderParameter(e,s.COMPILE_STATUS),n=(s.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+Sp(s.getShaderSource(e),o)}else return n}function yp(s,e){const t=Mp(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ep(s,e){let t;switch(e){case Sc:t="Linear";break;case Mc:t="Reinhard";break;case yc:t="Cineon";break;case Ec:t="ACESFilmic";break;case Ac:t="AgX";break;case wc:t="Neutral";break;case Tc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Er=new W;function Tp(){Ye.getLuminanceCoefficients(Er);const s=Er.x.toFixed(4),e=Er.y.toFixed(4),t=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ap(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oi).join(`
`)}function wp(s){const e=[];for(const t in s){const i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bp(s,e){const t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const n=s.getActiveAttrib(e,r),a=n.name;let o=1;n.type===s.FLOAT_MAT2&&(o=2),n.type===s.FLOAT_MAT3&&(o=3),n.type===s.FLOAT_MAT4&&(o=4),t[a]={type:n.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Oi(s){return s!==""}function Vo(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Go(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Rp=/^[ \t]*#include +<([\w\d./]+)>/gm;function _a(s){return s.replace(Rp,Pp)}const Cp=new Map;function Pp(s,e){let t=He[e];if(t===void 0){const i=Cp.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _a(t)}const Dp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ko(s){return s.replace(Dp,Lp)}function Lp(s,e,t,i){let r="";for(let n=parseInt(e);n<parseInt(t);n++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return r}function Wo(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Ip(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Zo?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ql?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===an&&(e="SHADOWMAP_TYPE_VSM"),e}function Up(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case _i:case xi:e="ENVMAP_TYPE_CUBE";break;case Fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Np(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===xi&&(e="ENVMAP_MODE_REFRACTION"),e}function Fp(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case $o:e="ENVMAP_BLENDING_MULTIPLY";break;case _c:e="ENVMAP_BLENDING_MIX";break;case xc:e="ENVMAP_BLENDING_ADD";break}return e}function Op(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Bp(s,e,t,i){const r=s.getContext(),n=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Ip(t),u=Up(t),f=Np(t),d=Fp(t),h=Op(t),l=Ap(t),g=wp(n),v=r.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oi).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oi).join(`
`),m.length>0&&(m+=`
`)):(p=[Wo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oi).join(`
`),m=[Wo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sn?"#define TONE_MAPPING":"",t.toneMapping!==Sn?He.tonemapping_pars_fragment:"",t.toneMapping!==Sn?Ep("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,yp("linearToOutputTexel",t.outputColorSpace),Tp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oi).join(`
`)),a=_a(a),a=Vo(a,t),a=Go(a,t),o=_a(o),o=Vo(o,t),o=Go(o,t),a=ko(a),o=ko(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[l,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===eo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=y+p+a,E=y+m+o,_=Bo(r,r.VERTEX_SHADER,w),M=Bo(r,r.FRAGMENT_SHADER,E);r.attachShader(v,_),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(b){if(s.debug.checkShaderErrors){const C=r.getProgramInfoLog(v)||"",L=r.getShaderInfoLog(_)||"",B=r.getShaderInfoLog(M)||"",F=C.trim(),H=L.trim(),U=B.trim();let N=!0,k=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,v,_,M);else{const K=Ho(r,_,"vertex"),Q=Ho(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+K+`
`+Q)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(H===""||U==="")&&(k=!1);k&&(b.diagnostics={runnable:N,programLog:F,vertexShader:{log:H,prefix:p},fragmentShader:{log:U,prefix:m}})}r.deleteShader(_),r.deleteShader(M),A=new Cr(r,v),S=bp(r,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(v,_p)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xp++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=M,this}let zp=0;class Hp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Vp(e),t.set(e,i)),i}}class Vp{constructor(e){this.id=zp++,this.code=e,this.usedTimes=0}}function Gp(s,e,t,i,r,n,a){const o=new fl,c=new Hp,u=new Set,f=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let l=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return u.add(S),S===0?"uv":`uv${S}`}function p(S,x,b,C,L){const B=C.fog,F=L.geometry,H=S.isMeshStandardMaterial?C.environment:null,U=(S.isMeshStandardMaterial?t:e).get(S.envMap||H),N=U&&U.mapping===Fr?U.image.height:null,k=g[S.type];S.precision!==null&&(l=r.getMaxPrecision(S.precision),l!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",l,"instead."));const K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Q=K!==void 0?K.length:0;let me=0;F.morphAttributes.position!==void 0&&(me=1),F.morphAttributes.normal!==void 0&&(me=2),F.morphAttributes.color!==void 0&&(me=3);let Te,ze,De,X;if(k){const Ke=Xt[k];Te=Ke.vertexShader,ze=Ke.fragmentShader}else Te=S.vertexShader,ze=S.fragmentShader,c.update(S),De=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);const J=s.getRenderTarget(),oe=s.state.buffers.depth.getReversed(),we=L.isInstancedMesh===!0,de=L.isBatchedMesh===!0,Ie=!!S.map,qe=!!S.matcap,I=!!U,et=!!S.aoMap,Ue=!!S.lightMap,Re=!!S.bumpMap,ve=!!S.normalMap,Ze=!!S.displacementMap,he=!!S.emissiveMap,Ne=!!S.metalnessMap,at=!!S.roughnessMap,it=S.anisotropy>0,D=S.clearcoat>0,R=S.dispersion>0,G=S.iridescence>0,$=S.sheen>0,ee=S.transmission>0,Z=it&&!!S.anisotropyMap,_e=D&&!!S.clearcoatMap,se=D&&!!S.clearcoatNormalMap,Me=D&&!!S.clearcoatRoughnessMap,ye=G&&!!S.iridescenceMap,ie=G&&!!S.iridescenceThicknessMap,ue=$&&!!S.sheenColorMap,Pe=$&&!!S.sheenRoughnessMap,Ee=!!S.specularMap,ce=!!S.specularColorMap,Oe=!!S.specularIntensityMap,O=ee&&!!S.transmissionMap,re=ee&&!!S.thicknessMap,ae=!!S.gradientMap,ge=!!S.alphaMap,te=S.alphaTest>0,j=!!S.alphaHash,Se=!!S.extensions;let Fe=Sn;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Fe=s.toneMapping);const tt={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:Te,fragmentShader:ze,defines:S.defines,customVertexShaderID:De,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:l,batching:de,batchingColor:de&&L._colorsTexture!==null,instancing:we,instancingColor:we&&L.instanceColor!==null,instancingMorph:we&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Si,alphaToCoverage:!!S.alphaToCoverage,map:Ie,matcap:qe,envMap:I,envMapMode:I&&U.mapping,envMapCubeUVHeight:N,aoMap:et,lightMap:Ue,bumpMap:Re,normalMap:ve,displacementMap:h&&Ze,emissiveMap:he,normalMapObjectSpace:ve&&S.normalMapType===Pc,normalMapTangentSpace:ve&&S.normalMapType===al,metalnessMap:Ne,roughnessMap:at,anisotropy:it,anisotropyMap:Z,clearcoat:D,clearcoatMap:_e,clearcoatNormalMap:se,clearcoatRoughnessMap:Me,dispersion:R,iridescence:G,iridescenceMap:ye,iridescenceThicknessMap:ie,sheen:$,sheenColorMap:ue,sheenRoughnessMap:Pe,specularMap:Ee,specularColorMap:ce,specularIntensityMap:Oe,transmission:ee,transmissionMap:O,thicknessMap:re,gradientMap:ae,opaque:S.transparent===!1&&S.blending===pi&&S.alphaToCoverage===!1,alphaMap:ge,alphaTest:te,alphaHash:j,combine:S.combine,mapUv:Ie&&v(S.map.channel),aoMapUv:et&&v(S.aoMap.channel),lightMapUv:Ue&&v(S.lightMap.channel),bumpMapUv:Re&&v(S.bumpMap.channel),normalMapUv:ve&&v(S.normalMap.channel),displacementMapUv:Ze&&v(S.displacementMap.channel),emissiveMapUv:he&&v(S.emissiveMap.channel),metalnessMapUv:Ne&&v(S.metalnessMap.channel),roughnessMapUv:at&&v(S.roughnessMap.channel),anisotropyMapUv:Z&&v(S.anisotropyMap.channel),clearcoatMapUv:_e&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&v(S.sheenRoughnessMap.channel),specularMapUv:Ee&&v(S.specularMap.channel),specularColorMapUv:ce&&v(S.specularColorMap.channel),specularIntensityMapUv:Oe&&v(S.specularIntensityMap.channel),transmissionMapUv:O&&v(S.transmissionMap.channel),thicknessMapUv:re&&v(S.thicknessMap.channel),alphaMapUv:ge&&v(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ve||it),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(Ie||ge),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:oe,skinning:L.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:me,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&b.length>0,shadowMapType:s.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Ie&&S.map.isVideoTexture===!0&&Ye.getTransfer(S.map.colorSpace)===Je,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(S.emissiveMap.colorSpace)===Je,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===Et,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Se&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&S.extensions.multiDraw===!0||de)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tt.vertexUv1s=u.has(1),tt.vertexUv2s=u.has(2),tt.vertexUv3s=u.has(3),u.clear(),tt}function m(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const b in S.defines)x.push(b),x.push(S.defines[b]);return S.isRawShaderMaterial===!1&&(y(x,S),w(x,S),x.push(s.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function y(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function w(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function E(S){const x=g[S.type];let b;if(x){const C=Xt[x];b=of.clone(C.uniforms)}else b=S.uniforms;return b}function _(S,x){let b;for(let C=0,L=f.length;C<L;C++){const B=f[C];if(B.cacheKey===x){b=B,++b.usedTimes;break}}return b===void 0&&(b=new Bp(s,x,S,n),f.push(b)),b}function M(S){if(--S.usedTimes===0){const x=f.indexOf(S);f[x]=f[f.length-1],f.pop(),S.destroy()}}function T(S){c.remove(S)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:E,acquireProgram:_,releaseProgram:M,releaseShaderCache:T,programs:f,dispose:A}}function kp(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function r(a,o,c){s.get(a)[o]=c}function n(){s=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:n}}function Wp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Xo(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yo(){const s=[];let e=0;const t=[],i=[],r=[];function n(){e=0,t.length=0,i.length=0,r.length=0}function a(d,h,l,g,v,p){let m=s[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:l,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},s[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=l,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=v,m.group=p),e++,m}function o(d,h,l,g,v,p){const m=a(d,h,l,g,v,p);l.transmission>0?i.push(m):l.transparent===!0?r.push(m):t.push(m)}function c(d,h,l,g,v,p){const m=a(d,h,l,g,v,p);l.transmission>0?i.unshift(m):l.transparent===!0?r.unshift(m):t.unshift(m)}function u(d,h){t.length>1&&t.sort(d||Wp),i.length>1&&i.sort(h||Xo),r.length>1&&r.sort(h||Xo)}function f(){for(let d=e,h=s.length;d<h;d++){const l=s[d];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}}return{opaque:t,transmissive:i,transparent:r,init:n,push:o,unshift:c,finish:f,sort:u}}function Xp(){let s=new WeakMap;function e(i,r){const n=s.get(i);let a;return n===void 0?(a=new Yo,s.set(i,[a])):r>=n.length?(a=new Yo,n.push(a)):a=n[r],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Yp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new We};break;case"SpotLight":t={position:new W,direction:new W,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new W,halfWidth:new W,halfHeight:new W};break}return s[e.id]=t,t}}}function qp(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Kp=0;function Zp(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $p(s){const e=new Yp,t=qp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new W);const r=new W,n=new ct,a=new ct;function o(u){let f=0,d=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let l=0,g=0,v=0,p=0,m=0,y=0,w=0,E=0,_=0,M=0,T=0;u.sort(Zp);for(let S=0,x=u.length;S<x;S++){const b=u[S],C=b.color,L=b.intensity,B=b.distance,F=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)f+=C.r*L,d+=C.g*L,h+=C.b*L;else if(b.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(b.sh.coefficients[H],L);T++}else if(b.isDirectionalLight){const H=e.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const U=b.shadow,N=t.get(b);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,i.directionalShadow[l]=N,i.directionalShadowMap[l]=F,i.directionalShadowMatrix[l]=b.shadow.matrix,y++}i.directional[l]=H,l++}else if(b.isSpotLight){const H=e.get(b);H.position.setFromMatrixPosition(b.matrixWorld),H.color.copy(C).multiplyScalar(L),H.distance=B,H.coneCos=Math.cos(b.angle),H.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),H.decay=b.decay,i.spot[v]=H;const U=b.shadow;if(b.map&&(i.spotLightMap[_]=b.map,_++,U.updateMatrices(b),b.castShadow&&M++),i.spotLightMatrix[v]=U.matrix,b.castShadow){const N=t.get(b);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,i.spotShadow[v]=N,i.spotShadowMap[v]=F,E++}v++}else if(b.isRectAreaLight){const H=e.get(b);H.color.copy(C).multiplyScalar(L),H.halfWidth.set(b.width*.5,0,0),H.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=H,p++}else if(b.isPointLight){const H=e.get(b);if(H.color.copy(b.color).multiplyScalar(b.intensity),H.distance=b.distance,H.decay=b.decay,b.castShadow){const U=b.shadow,N=t.get(b);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,N.shadowCameraNear=U.camera.near,N.shadowCameraFar=U.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=b.shadow.matrix,w++}i.point[g]=H,g++}else if(b.isHemisphereLight){const H=e.get(b);H.skyColor.copy(b.color).multiplyScalar(L),H.groundColor.copy(b.groundColor).multiplyScalar(L),i.hemi[m]=H,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;const A=i.hash;(A.directionalLength!==l||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==w||A.numSpotShadows!==E||A.numSpotMaps!==_||A.numLightProbes!==T)&&(i.directional.length=l,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=E+_-M,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,A.directionalLength=l,A.pointLength=g,A.spotLength=v,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=w,A.numSpotShadows=E,A.numSpotMaps=_,A.numLightProbes=T,i.version=Kp++)}function c(u,f){let d=0,h=0,l=0,g=0,v=0;const p=f.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){const w=u[m];if(w.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(w.isSpotLight){const E=i.spot[l];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),l++}else if(w.isRectAreaLight){const E=i.rectArea[g];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),a.identity(),n.copy(w.matrixWorld),n.premultiply(p),a.extractRotation(n),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const E=i.point[h];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),h++}else if(w.isHemisphereLight){const E=i.hemi[v];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:i}}function qo(s){const e=new $p(s),t=[],i=[];function r(f){u.camera=f,t.length=0,i.length=0}function n(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:n,pushShadow:a}}function Jp(s){let e=new WeakMap;function t(r,n=0){const a=e.get(r);let o;return a===void 0?(o=new qo(s),e.set(r,[o])):n>=a.length?(o=new qo(s),a.push(o)):o=a[n],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const jp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qp=`uniform sampler2D shadow_pass;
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
}`;function em(s,e,t){let i=new Pa;const r=new Ve,n=new Ve,a=new lt,o=new xf({depthPacking:Cc}),c=new Sf,u={},f=t.maxTextureSize,d={[yn]:Et,[Et]:yn,[on]:on},h=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:jp,fragmentShader:Qp}),l=h.clone();l.defines.HORIZONTAL_PASS=1;const g=new fn;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Vt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zo;let m=this.type;this.render=function(M,T,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;const S=s.getRenderTarget(),x=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),C=s.state;C.setBlending(xn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const L=m!==an&&this.type===an,B=m===an&&this.type!==an;for(let F=0,H=M.length;F<H;F++){const U=M[F],N=U.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const k=N.getFrameExtents();if(r.multiply(k),n.copy(N.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(n.x=Math.floor(f/k.x),r.x=n.x*k.x,N.mapSize.x=n.x),r.y>f&&(n.y=Math.floor(f/k.y),r.y=n.y*k.y,N.mapSize.y=n.y)),N.map===null||L===!0||B===!0){const Q=this.type!==an?{minFilter:Gt,magFilter:Gt}:{};N.map!==null&&N.map.dispose(),N.map=new Xn(r.x,r.y,Q),N.map.texture.name=U.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();const K=N.getViewportCount();for(let Q=0;Q<K;Q++){const me=N.getViewport(Q);a.set(n.x*me.x,n.y*me.y,n.x*me.z,n.y*me.w),C.viewport(a),N.updateMatrices(U,Q),i=N.getFrustum(),E(T,A,N.camera,U,this.type)}N.isPointLightShadow!==!0&&this.type===an&&y(N,A),N.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(S,x,b)};function y(M,T){const A=e.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,l.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,l.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Xn(r.x,r.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,A,h,v,null),l.uniforms.shadow_pass.value=M.mapPass.texture,l.uniforms.resolution.value=M.mapSize,l.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,A,l,v,null)}function w(M,T,A,S){let x=null;const b=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(b!==void 0)x=b;else if(x=A.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const C=x.uuid,L=T.uuid;let B=u[C];B===void 0&&(B={},u[C]=B);let F=B[L];F===void 0&&(F=x.clone(),B[L]=F,T.addEventListener("dispose",_)),x=F}if(x.visible=T.visible,x.wireframe=T.wireframe,S===an?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:d[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const C=s.properties.get(x);C.light=A}return x}function E(M,T,A,S,x){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===an)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);const L=e.update(M),B=M.material;if(Array.isArray(B)){const F=L.groups;for(let H=0,U=F.length;H<U;H++){const N=F[H],k=B[N.materialIndex];if(k&&k.visible){const K=w(M,k,S,x);M.onBeforeShadow(s,M,T,A,L,K,N),s.renderBufferDirect(A,null,L,K,M,N),M.onAfterShadow(s,M,T,A,L,K,N)}}}else if(B.visible){const F=w(M,B,S,x);M.onBeforeShadow(s,M,T,A,L,F,null),s.renderBufferDirect(A,null,L,F,M,null),M.onAfterShadow(s,M,T,A,L,F,null)}}const C=M.children;for(let L=0,B=C.length;L<B;L++)E(C[L],T,A,S,x)}function _(M){M.target.removeEventListener("dispose",_);for(const A in u){const S=u[A],x=M.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const tm={[Ds]:Ls,[Is]:Fs,[Us]:Os,[vi]:Ns,[Ls]:Ds,[Fs]:Is,[Os]:Us,[Ns]:vi};function nm(s,e){function t(){let O=!1;const re=new lt;let ae=null;const ge=new lt(0,0,0,0);return{setMask:function(te){ae!==te&&!O&&(s.colorMask(te,te,te,te),ae=te)},setLocked:function(te){O=te},setClear:function(te,j,Se,Fe,tt){tt===!0&&(te*=Fe,j*=Fe,Se*=Fe),re.set(te,j,Se,Fe),ge.equals(re)===!1&&(s.clearColor(te,j,Se,Fe),ge.copy(re))},reset:function(){O=!1,ae=null,ge.set(-1,0,0,0)}}}function i(){let O=!1,re=!1,ae=null,ge=null,te=null;return{setReversed:function(j){if(re!==j){const Se=e.get("EXT_clip_control");j?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),re=j;const Fe=te;te=null,this.setClear(Fe)}},getReversed:function(){return re},setTest:function(j){j?J(s.DEPTH_TEST):oe(s.DEPTH_TEST)},setMask:function(j){ae!==j&&!O&&(s.depthMask(j),ae=j)},setFunc:function(j){if(re&&(j=tm[j]),ge!==j){switch(j){case Ds:s.depthFunc(s.NEVER);break;case Ls:s.depthFunc(s.ALWAYS);break;case Is:s.depthFunc(s.LESS);break;case vi:s.depthFunc(s.LEQUAL);break;case Us:s.depthFunc(s.EQUAL);break;case Ns:s.depthFunc(s.GEQUAL);break;case Fs:s.depthFunc(s.GREATER);break;case Os:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=j}},setLocked:function(j){O=j},setClear:function(j){te!==j&&(re&&(j=1-j),s.clearDepth(j),te=j)},reset:function(){O=!1,ae=null,ge=null,te=null,re=!1}}}function r(){let O=!1,re=null,ae=null,ge=null,te=null,j=null,Se=null,Fe=null,tt=null;return{setTest:function(Ke){O||(Ke?J(s.STENCIL_TEST):oe(s.STENCIL_TEST))},setMask:function(Ke){re!==Ke&&!O&&(s.stencilMask(Ke),re=Ke)},setFunc:function(Ke,Qt,Wt){(ae!==Ke||ge!==Qt||te!==Wt)&&(s.stencilFunc(Ke,Qt,Wt),ae=Ke,ge=Qt,te=Wt)},setOp:function(Ke,Qt,Wt){(j!==Ke||Se!==Qt||Fe!==Wt)&&(s.stencilOp(Ke,Qt,Wt),j=Ke,Se=Qt,Fe=Wt)},setLocked:function(Ke){O=Ke},setClear:function(Ke){tt!==Ke&&(s.clearStencil(Ke),tt=Ke)},reset:function(){O=!1,re=null,ae=null,ge=null,te=null,j=null,Se=null,Fe=null,tt=null}}}const n=new t,a=new i,o=new r,c=new WeakMap,u=new WeakMap;let f={},d={},h=new WeakMap,l=[],g=null,v=!1,p=null,m=null,y=null,w=null,E=null,_=null,M=null,T=new We(0,0,0),A=0,S=!1,x=null,b=null,C=null,L=null,B=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,U=0;const N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),H=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),H=U>=2);let k=null,K={};const Q=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),Te=new lt().fromArray(Q),ze=new lt().fromArray(me);function De(O,re,ae,ge){const te=new Uint8Array(4),j=s.createTexture();s.bindTexture(O,j),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Se=0;Se<ae;Se++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,te):s.texImage2D(re+Se,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,te);return j}const X={};X[s.TEXTURE_2D]=De(s.TEXTURE_2D,s.TEXTURE_2D,1),X[s.TEXTURE_CUBE_MAP]=De(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[s.TEXTURE_2D_ARRAY]=De(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),X[s.TEXTURE_3D]=De(s.TEXTURE_3D,s.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(s.DEPTH_TEST),a.setFunc(vi),Re(!1),ve(Za),J(s.CULL_FACE),et(xn);function J(O){f[O]!==!0&&(s.enable(O),f[O]=!0)}function oe(O){f[O]!==!1&&(s.disable(O),f[O]=!1)}function we(O,re){return d[O]!==re?(s.bindFramebuffer(O,re),d[O]=re,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=re),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=re),!0):!1}function de(O,re){let ae=l,ge=!1;if(O){ae=h.get(re),ae===void 0&&(ae=[],h.set(re,ae));const te=O.textures;if(ae.length!==te.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let j=0,Se=te.length;j<Se;j++)ae[j]=s.COLOR_ATTACHMENT0+j;ae.length=te.length,ge=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,ge=!0);ge&&s.drawBuffers(ae)}function Ie(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const qe={[Fn]:s.FUNC_ADD,[tc]:s.FUNC_SUBTRACT,[nc]:s.FUNC_REVERSE_SUBTRACT};qe[ic]=s.MIN,qe[rc]=s.MAX;const I={[sc]:s.ZERO,[ac]:s.ONE,[oc]:s.SRC_COLOR,[Cs]:s.SRC_ALPHA,[dc]:s.SRC_ALPHA_SATURATE,[uc]:s.DST_COLOR,[cc]:s.DST_ALPHA,[lc]:s.ONE_MINUS_SRC_COLOR,[Ps]:s.ONE_MINUS_SRC_ALPHA,[hc]:s.ONE_MINUS_DST_COLOR,[fc]:s.ONE_MINUS_DST_ALPHA,[pc]:s.CONSTANT_COLOR,[mc]:s.ONE_MINUS_CONSTANT_COLOR,[gc]:s.CONSTANT_ALPHA,[vc]:s.ONE_MINUS_CONSTANT_ALPHA};function et(O,re,ae,ge,te,j,Se,Fe,tt,Ke){if(O===xn){v===!0&&(oe(s.BLEND),v=!1);return}if(v===!1&&(J(s.BLEND),v=!0),O!==ec){if(O!==p||Ke!==S){if((m!==Fn||E!==Fn)&&(s.blendEquation(s.FUNC_ADD),m=Fn,E=Fn),Ke)switch(O){case pi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $a:s.blendFunc(s.ONE,s.ONE);break;case Ja:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ja:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $a:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ja:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ja:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,w=null,_=null,M=null,T.set(0,0,0),A=0,p=O,S=Ke}return}te=te||re,j=j||ae,Se=Se||ge,(re!==m||te!==E)&&(s.blendEquationSeparate(qe[re],qe[te]),m=re,E=te),(ae!==y||ge!==w||j!==_||Se!==M)&&(s.blendFuncSeparate(I[ae],I[ge],I[j],I[Se]),y=ae,w=ge,_=j,M=Se),(Fe.equals(T)===!1||tt!==A)&&(s.blendColor(Fe.r,Fe.g,Fe.b,tt),T.copy(Fe),A=tt),p=O,S=!1}function Ue(O,re){O.side===on?oe(s.CULL_FACE):J(s.CULL_FACE);let ae=O.side===Et;re&&(ae=!ae),Re(ae),O.blending===pi&&O.transparent===!1?et(xn):et(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),n.setMask(O.colorWrite);const ge=O.stencilWrite;o.setTest(ge),ge&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),he(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Re(O){x!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),x=O)}function ve(O){O!==Jl?(J(s.CULL_FACE),O!==b&&(O===Za?s.cullFace(s.BACK):O===jl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):oe(s.CULL_FACE),b=O}function Ze(O){O!==C&&(H&&s.lineWidth(O),C=O)}function he(O,re,ae){O?(J(s.POLYGON_OFFSET_FILL),(L!==re||B!==ae)&&(s.polygonOffset(re,ae),L=re,B=ae)):oe(s.POLYGON_OFFSET_FILL)}function Ne(O){O?J(s.SCISSOR_TEST):oe(s.SCISSOR_TEST)}function at(O){O===void 0&&(O=s.TEXTURE0+F-1),k!==O&&(s.activeTexture(O),k=O)}function it(O,re,ae){ae===void 0&&(k===null?ae=s.TEXTURE0+F-1:ae=k);let ge=K[ae];ge===void 0&&(ge={type:void 0,texture:void 0},K[ae]=ge),(ge.type!==O||ge.texture!==re)&&(k!==ae&&(s.activeTexture(ae),k=ae),s.bindTexture(O,re||X[O]),ge.type=O,ge.texture=re)}function D(){const O=K[k];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(O){Te.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Te.copy(O))}function Pe(O){ze.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ze.copy(O))}function Ee(O,re){let ae=u.get(re);ae===void 0&&(ae=new WeakMap,u.set(re,ae));let ge=ae.get(O);ge===void 0&&(ge=s.getUniformBlockIndex(re,O.name),ae.set(O,ge))}function ce(O,re){const ge=u.get(re).get(O);c.get(re)!==ge&&(s.uniformBlockBinding(re,ge,O.__bindingPointIndex),c.set(re,ge))}function Oe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},k=null,K={},d={},h=new WeakMap,l=[],g=null,v=!1,p=null,m=null,y=null,w=null,E=null,_=null,M=null,T=new We(0,0,0),A=0,S=!1,x=null,b=null,C=null,L=null,B=null,Te.set(0,0,s.canvas.width,s.canvas.height),ze.set(0,0,s.canvas.width,s.canvas.height),n.reset(),a.reset(),o.reset()}return{buffers:{color:n,depth:a,stencil:o},enable:J,disable:oe,bindFramebuffer:we,drawBuffers:de,useProgram:Ie,setBlending:et,setMaterial:Ue,setFlipSided:Re,setCullFace:ve,setLineWidth:Ze,setPolygonOffset:he,setScissorTest:Ne,activeTexture:at,bindTexture:it,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:G,texImage2D:ye,texImage3D:ie,updateUBOMapping:Ee,uniformBlockBinding:ce,texStorage2D:se,texStorage3D:Me,texSubImage2D:$,texSubImage3D:ee,compressedTexSubImage2D:Z,compressedTexSubImage3D:_e,scissor:ue,viewport:Pe,reset:Oe}}function im(s,e,t,i,r,n,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ve,f=new WeakMap;let d;const h=new WeakMap;let l=!1;try{l=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return l?new OffscreenCanvas(D,R):Wi("canvas")}function v(D,R,G){let $=1;const ee=it(D);if((ee.width>G||ee.height>G)&&($=G/Math.max(ee.width,ee.height)),$<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Z=Math.floor($*ee.width),_e=Math.floor($*ee.height);d===void 0&&(d=g(Z,_e));const se=R?g(Z,_e):d;return se.width=Z,se.height=_e,se.getContext("2d").drawImage(D,0,0,Z,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Z+"x"+_e+")."),se}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(D,R,G,$,ee=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Z=R;if(R===s.RED&&(G===s.FLOAT&&(Z=s.R32F),G===s.HALF_FLOAT&&(Z=s.R16F),G===s.UNSIGNED_BYTE&&(Z=s.R8)),R===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.R8UI),G===s.UNSIGNED_SHORT&&(Z=s.R16UI),G===s.UNSIGNED_INT&&(Z=s.R32UI),G===s.BYTE&&(Z=s.R8I),G===s.SHORT&&(Z=s.R16I),G===s.INT&&(Z=s.R32I)),R===s.RG&&(G===s.FLOAT&&(Z=s.RG32F),G===s.HALF_FLOAT&&(Z=s.RG16F),G===s.UNSIGNED_BYTE&&(Z=s.RG8)),R===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RG8UI),G===s.UNSIGNED_SHORT&&(Z=s.RG16UI),G===s.UNSIGNED_INT&&(Z=s.RG32UI),G===s.BYTE&&(Z=s.RG8I),G===s.SHORT&&(Z=s.RG16I),G===s.INT&&(Z=s.RG32I)),R===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),G===s.UNSIGNED_INT&&(Z=s.RGB32UI),G===s.BYTE&&(Z=s.RGB8I),G===s.SHORT&&(Z=s.RGB16I),G===s.INT&&(Z=s.RGB32I)),R===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),G===s.UNSIGNED_INT&&(Z=s.RGBA32UI),G===s.BYTE&&(Z=s.RGBA8I),G===s.SHORT&&(Z=s.RGBA16I),G===s.INT&&(Z=s.RGBA32I)),R===s.RGB&&(G===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),R===s.RGBA){const _e=ee?Dr:Ye.getTransfer($);G===s.FLOAT&&(Z=s.RGBA32F),G===s.HALF_FLOAT&&(Z=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Z=_e===Je?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function E(D,R){let G;return D?R===null||R===Wn||R===Vi?G=s.DEPTH24_STENCIL8:R===ln?G=s.DEPTH32F_STENCIL8:R===Hi&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Wn||R===Vi?G=s.DEPTH_COMPONENT24:R===ln?G=s.DEPTH_COMPONENT32F:R===Hi&&(G=s.DEPTH_COMPONENT16),G}function _(D,R){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==Gt&&D.minFilter!==zt?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function M(D){const R=D.target;R.removeEventListener("dispose",M),A(R),R.isVideoTexture&&f.delete(R)}function T(D){const R=D.target;R.removeEventListener("dispose",T),x(R)}function A(D){const R=i.get(D);if(R.__webglInit===void 0)return;const G=D.source,$=h.get(G);if($){const ee=$[R.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(D),Object.keys($).length===0&&h.delete(G)}i.remove(D)}function S(D){const R=i.get(D);s.deleteTexture(R.__webglTexture);const G=D.source,$=h.get(G);delete $[R.__cacheKey],a.memory.textures--}function x(D){const R=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(R.__webglFramebuffer[$]))for(let ee=0;ee<R.__webglFramebuffer[$].length;ee++)s.deleteFramebuffer(R.__webglFramebuffer[$][ee]);else s.deleteFramebuffer(R.__webglFramebuffer[$]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[$])}else{if(Array.isArray(R.__webglFramebuffer))for(let $=0;$<R.__webglFramebuffer.length;$++)s.deleteFramebuffer(R.__webglFramebuffer[$]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let $=0;$<R.__webglColorRenderbuffer.length;$++)R.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[$]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const G=D.textures;for(let $=0,ee=G.length;$<ee;$++){const Z=i.get(G[$]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(G[$])}i.remove(D)}let b=0;function C(){b=0}function L(){const D=b;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),b+=1,D}function B(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function F(D,R){const G=i.get(D);if(D.isVideoTexture&&Ne(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const $=D.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,D,R);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+R)}function H(D,R){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){X(G,D,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+R)}function U(D,R){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){X(G,D,R);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+R)}function N(D,R){const G=i.get(D);if(D.version>0&&G.__version!==D.version){J(G,D,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+R)}const k={[Hs]:s.REPEAT,[zn]:s.CLAMP_TO_EDGE,[Vs]:s.MIRRORED_REPEAT},K={[Gt]:s.NEAREST,[bc]:s.NEAREST_MIPMAP_NEAREST,[er]:s.NEAREST_MIPMAP_LINEAR,[zt]:s.LINEAR,[Wr]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},Q={[Dc]:s.NEVER,[Oc]:s.ALWAYS,[Lc]:s.LESS,[ol]:s.LEQUAL,[Ic]:s.EQUAL,[Fc]:s.GEQUAL,[Uc]:s.GREATER,[Nc]:s.NOTEQUAL};function me(D,R){if(R.type===ln&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===zt||R.magFilter===Wr||R.magFilter===er||R.magFilter===Hn||R.minFilter===zt||R.minFilter===Wr||R.minFilter===er||R.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,k[R.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,k[R.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,k[R.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,K[R.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,K[R.minFilter]),R.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Q[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gt||R.minFilter!==er&&R.minFilter!==Hn||R.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Te(D,R){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",M));const $=R.source;let ee=h.get($);ee===void 0&&(ee={},h.set($,ee));const Z=B(R);if(Z!==D.__cacheKey){ee[Z]===void 0&&(ee[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[Z].usedTimes++;const _e=ee[D.__cacheKey];_e!==void 0&&(ee[D.__cacheKey].usedTimes--,_e.usedTimes===0&&S(R)),D.__cacheKey=Z,D.__webglTexture=ee[Z].texture}return G}function ze(D,R,G){return Math.floor(Math.floor(D/G)/R)}function De(D,R,G,$){const Z=D.updateRanges;if(Z.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,G,$,R.data);else{Z.sort((ie,ue)=>ie.start-ue.start);let _e=0;for(let ie=1;ie<Z.length;ie++){const ue=Z[_e],Pe=Z[ie],Ee=ue.start+ue.count,ce=ze(Pe.start,R.width,4),Oe=ze(ue.start,R.width,4);Pe.start<=Ee+1&&ce===Oe&&ze(Pe.start+Pe.count-1,R.width,4)===ce?ue.count=Math.max(ue.count,Pe.start+Pe.count-ue.start):(++_e,Z[_e]=Pe)}Z.length=_e+1;const se=s.getParameter(s.UNPACK_ROW_LENGTH),Me=s.getParameter(s.UNPACK_SKIP_PIXELS),ye=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let ie=0,ue=Z.length;ie<ue;ie++){const Pe=Z[ie],Ee=Math.floor(Pe.start/4),ce=Math.ceil(Pe.count/4),Oe=Ee%R.width,O=Math.floor(Ee/R.width),re=ce,ae=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Oe),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),t.texSubImage2D(s.TEXTURE_2D,0,Oe,O,re,ae,G,$,R.data)}D.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),s.pixelStorei(s.UNPACK_SKIP_ROWS,ye)}}function X(D,R,G){let $=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&($=s.TEXTURE_3D);const ee=Te(D,R),Z=R.source;t.bindTexture($,D.__webglTexture,s.TEXTURE0+G);const _e=i.get(Z);if(Z.version!==_e.__version||ee===!0){t.activeTexture(s.TEXTURE0+G);const se=Ye.getPrimaries(Ye.workingColorSpace),Me=R.colorSpace===vn?null:Ye.getPrimaries(R.colorSpace),ye=R.colorSpace===vn||se===Me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ie=v(R.image,!1,r.maxTextureSize);ie=at(R,ie);const ue=n.convert(R.format,R.colorSpace),Pe=n.convert(R.type);let Ee=w(R.internalFormat,ue,Pe,R.colorSpace,R.isVideoTexture);me($,R);let ce;const Oe=R.mipmaps,O=R.isVideoTexture!==!0,re=_e.__version===void 0||ee===!0,ae=Z.dataReady,ge=_(R,ie);if(R.isDepthTexture)Ee=E(R.format===ki,R.type),re&&(O?t.texStorage2D(s.TEXTURE_2D,1,Ee,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Ee,ie.width,ie.height,0,ue,Pe,null));else if(R.isDataTexture)if(Oe.length>0){O&&re&&t.texStorage2D(s.TEXTURE_2D,ge,Ee,Oe[0].width,Oe[0].height);for(let te=0,j=Oe.length;te<j;te++)ce=Oe[te],O?ae&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ce.width,ce.height,ue,Pe,ce.data):t.texImage2D(s.TEXTURE_2D,te,Ee,ce.width,ce.height,0,ue,Pe,ce.data);R.generateMipmaps=!1}else O?(re&&t.texStorage2D(s.TEXTURE_2D,ge,Ee,ie.width,ie.height),ae&&De(R,ie,ue,Pe)):t.texImage2D(s.TEXTURE_2D,0,Ee,ie.width,ie.height,0,ue,Pe,ie.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){O&&re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ee,Oe[0].width,Oe[0].height,ie.depth);for(let te=0,j=Oe.length;te<j;te++)if(ce=Oe[te],R.format!==Ht)if(ue!==null)if(O){if(ae)if(R.layerUpdates.size>0){const Se=Eo(ce.width,ce.height,R.format,R.type);for(const Fe of R.layerUpdates){const tt=ce.data.subarray(Fe*Se/ce.data.BYTES_PER_ELEMENT,(Fe+1)*Se/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,Fe,ce.width,ce.height,1,ue,tt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,ce.width,ce.height,ie.depth,ue,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,Ee,ce.width,ce.height,ie.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ae&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,ce.width,ce.height,ie.depth,ue,Pe,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,Ee,ce.width,ce.height,ie.depth,0,ue,Pe,ce.data)}else{O&&re&&t.texStorage2D(s.TEXTURE_2D,ge,Ee,Oe[0].width,Oe[0].height);for(let te=0,j=Oe.length;te<j;te++)ce=Oe[te],R.format!==Ht?ue!==null?O?ae&&t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,ce.width,ce.height,ue,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,te,Ee,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ae&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ce.width,ce.height,ue,Pe,ce.data):t.texImage2D(s.TEXTURE_2D,te,Ee,ce.width,ce.height,0,ue,Pe,ce.data)}else if(R.isDataArrayTexture)if(O){if(re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ee,ie.width,ie.height,ie.depth),ae)if(R.layerUpdates.size>0){const te=Eo(ie.width,ie.height,R.format,R.type);for(const j of R.layerUpdates){const Se=ie.data.subarray(j*te/ie.data.BYTES_PER_ELEMENT,(j+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,ie.width,ie.height,1,ue,Pe,Se)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ue,Pe,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ee,ie.width,ie.height,ie.depth,0,ue,Pe,ie.data);else if(R.isData3DTexture)O?(re&&t.texStorage3D(s.TEXTURE_3D,ge,Ee,ie.width,ie.height,ie.depth),ae&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ue,Pe,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Ee,ie.width,ie.height,ie.depth,0,ue,Pe,ie.data);else if(R.isFramebufferTexture){if(re)if(O)t.texStorage2D(s.TEXTURE_2D,ge,Ee,ie.width,ie.height);else{let te=ie.width,j=ie.height;for(let Se=0;Se<ge;Se++)t.texImage2D(s.TEXTURE_2D,Se,Ee,te,j,0,ue,Pe,null),te>>=1,j>>=1}}else if(Oe.length>0){if(O&&re){const te=it(Oe[0]);t.texStorage2D(s.TEXTURE_2D,ge,Ee,te.width,te.height)}for(let te=0,j=Oe.length;te<j;te++)ce=Oe[te],O?ae&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ue,Pe,ce):t.texImage2D(s.TEXTURE_2D,te,Ee,ue,Pe,ce);R.generateMipmaps=!1}else if(O){if(re){const te=it(ie);t.texStorage2D(s.TEXTURE_2D,ge,Ee,te.width,te.height)}ae&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,Pe,ie)}else t.texImage2D(s.TEXTURE_2D,0,Ee,ue,Pe,ie);p(R)&&m($),_e.__version=Z.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function J(D,R,G){if(R.image.length!==6)return;const $=Te(D,R),ee=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+G);const Z=i.get(ee);if(ee.version!==Z.__version||$===!0){t.activeTexture(s.TEXTURE0+G);const _e=Ye.getPrimaries(Ye.workingColorSpace),se=R.colorSpace===vn?null:Ye.getPrimaries(R.colorSpace),Me=R.colorSpace===vn||_e===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const ye=R.isCompressedTexture||R.image[0].isCompressedTexture,ie=R.image[0]&&R.image[0].isDataTexture,ue=[];for(let j=0;j<6;j++)!ye&&!ie?ue[j]=v(R.image[j],!0,r.maxCubemapSize):ue[j]=ie?R.image[j].image:R.image[j],ue[j]=at(R,ue[j]);const Pe=ue[0],Ee=n.convert(R.format,R.colorSpace),ce=n.convert(R.type),Oe=w(R.internalFormat,Ee,ce,R.colorSpace),O=R.isVideoTexture!==!0,re=Z.__version===void 0||$===!0,ae=ee.dataReady;let ge=_(R,Pe);me(s.TEXTURE_CUBE_MAP,R);let te;if(ye){O&&re&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Oe,Pe.width,Pe.height);for(let j=0;j<6;j++){te=ue[j].mipmaps;for(let Se=0;Se<te.length;Se++){const Fe=te[Se];R.format!==Ht?Ee!==null?O?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,0,0,Fe.width,Fe.height,Ee,Fe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,Oe,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,0,0,Fe.width,Fe.height,Ee,ce,Fe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se,Oe,Fe.width,Fe.height,0,Ee,ce,Fe.data)}}}else{if(te=R.mipmaps,O&&re){te.length>0&&ge++;const j=it(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,Oe,j.width,j.height)}for(let j=0;j<6;j++)if(ie){O?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ue[j].width,ue[j].height,Ee,ce,ue[j].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Oe,ue[j].width,ue[j].height,0,Ee,ce,ue[j].data);for(let Se=0;Se<te.length;Se++){const tt=te[Se].image[j].image;O?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,0,0,tt.width,tt.height,Ee,ce,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,Oe,tt.width,tt.height,0,Ee,ce,tt.data)}}else{O?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ee,ce,ue[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Oe,Ee,ce,ue[j]);for(let Se=0;Se<te.length;Se++){const Fe=te[Se];O?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,0,0,Ee,ce,Fe.image[j]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Se+1,Oe,Ee,ce,Fe.image[j])}}}p(R)&&m(s.TEXTURE_CUBE_MAP),Z.__version=ee.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function oe(D,R,G,$,ee,Z){const _e=n.convert(G.format,G.colorSpace),se=n.convert(G.type),Me=w(G.internalFormat,_e,se,G.colorSpace),ye=i.get(R),ie=i.get(G);if(ie.__renderTarget=R,!ye.__hasExternalTextures){const ue=Math.max(1,R.width>>Z),Pe=Math.max(1,R.height>>Z);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,Z,Me,ue,Pe,R.depth,0,_e,se,null):t.texImage2D(ee,Z,Me,ue,Pe,0,_e,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),he(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,ee,ie.__webglTexture,0,Ze(R)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,ee,ie.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(D,R,G){if(s.bindRenderbuffer(s.RENDERBUFFER,D),R.depthBuffer){const $=R.depthTexture,ee=$&&$.isDepthTexture?$.type:null,Z=E(R.stencilBuffer,ee),_e=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=Ze(R);he(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,Z,R.width,R.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,Z,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Z,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,D)}else{const $=R.textures;for(let ee=0;ee<$.length;ee++){const Z=$[ee],_e=n.convert(Z.format,Z.colorSpace),se=n.convert(Z.type),Me=w(Z.internalFormat,_e,se,Z.colorSpace),ye=Ze(R);G&&he(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,Me,R.width,R.height):he(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,Me,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Me,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function de(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(R.depthTexture);$.__renderTarget=R,(!$.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),F(R.depthTexture,0);const ee=$.__webglTexture,Z=Ze(R);if(R.depthTexture.format===Gi)he(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(R.depthTexture.format===ki)he(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ie(D){const R=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const $=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),$){const ee=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,$.removeEventListener("dispose",ee)};$.addEventListener("dispose",ee),R.__depthDisposeCallback=ee}R.__boundDepthTexture=$}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const $=D.texture.mipmaps;$&&$.length>0?de(R.__webglFramebuffer[0],D):de(R.__webglFramebuffer,D)}else if(G){R.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[$]),R.__webglDepthbuffer[$]===void 0)R.__webglDepthbuffer[$]=s.createRenderbuffer(),we(R.__webglDepthbuffer[$],D,!1);else{const ee=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=R.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Z)}}else{const $=D.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),we(R.__webglDepthbuffer,D,!1);else{const ee=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,Z)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function qe(D,R,G){const $=i.get(D);R!==void 0&&oe($.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ie(D)}function I(D){const R=D.texture,G=i.get(D),$=i.get(R);D.addEventListener("dispose",T);const ee=D.textures,Z=D.isWebGLCubeRenderTarget===!0,_e=ee.length>1;if(_e||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=R.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let se=0;se<6;se++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[se]=[];for(let Me=0;Me<R.mipmaps.length;Me++)G.__webglFramebuffer[se][Me]=s.createFramebuffer()}else G.__webglFramebuffer[se]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let se=0;se<R.mipmaps.length;se++)G.__webglFramebuffer[se]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(_e)for(let se=0,Me=ee.length;se<Me;se++){const ye=i.get(ee[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&he(D)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let se=0;se<ee.length;se++){const Me=ee[se];G.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[se]);const ye=n.convert(Me.format,Me.colorSpace),ie=n.convert(Me.type),ue=w(Me.internalFormat,ye,ie,Me.colorSpace,D.isXRRenderTarget===!0),Pe=Ze(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ue,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,G.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),we(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),me(s.TEXTURE_CUBE_MAP,R);for(let se=0;se<6;se++)if(R.mipmaps&&R.mipmaps.length>0)for(let Me=0;Me<R.mipmaps.length;Me++)oe(G.__webglFramebuffer[se][Me],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Me);else oe(G.__webglFramebuffer[se],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);p(R)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let se=0,Me=ee.length;se<Me;se++){const ye=ee[se],ie=i.get(ye);let ue=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ue=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,ie.__webglTexture),me(ue,ye),oe(G.__webglFramebuffer,D,ye,s.COLOR_ATTACHMENT0+se,ue,0),p(ye)&&m(ue)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(se=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,$.__webglTexture),me(se,R),R.mipmaps&&R.mipmaps.length>0)for(let Me=0;Me<R.mipmaps.length;Me++)oe(G.__webglFramebuffer[Me],D,R,s.COLOR_ATTACHMENT0,se,Me);else oe(G.__webglFramebuffer,D,R,s.COLOR_ATTACHMENT0,se,0);p(R)&&m(se),t.unbindTexture()}D.depthBuffer&&Ie(D)}function et(D){const R=D.textures;for(let G=0,$=R.length;G<$;G++){const ee=R[G];if(p(ee)){const Z=y(D),_e=i.get(ee).__webglTexture;t.bindTexture(Z,_e),m(Z),t.unbindTexture()}}}const Ue=[],Re=[];function ve(D){if(D.samples>0){if(he(D)===!1){const R=D.textures,G=D.width,$=D.height;let ee=s.COLOR_BUFFER_BIT;const Z=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=i.get(D),se=R.length>1;if(se)for(let ye=0;ye<R.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const Me=D.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ye=0;ye<R.length;ye++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_e.__webglColorRenderbuffer[ye]);const ie=i.get(R[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,G,$,0,0,G,$,ee,s.NEAREST),c===!0&&(Ue.length=0,Re.length=0,Ue.push(s.COLOR_ATTACHMENT0+ye),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ue.push(Z),Re.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Re)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let ye=0;ye<R.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,_e.__webglColorRenderbuffer[ye]);const ie=i.get(R[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,_e.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,ie,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const R=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Ze(D){return Math.min(r.maxSamples,D.samples)}function he(D){const R=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ne(D){const R=a.render.frame;f.get(D)!==R&&(f.set(D,R),D.update())}function at(D,R){const G=D.colorSpace,$=D.format,ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Si&&G!==vn&&(Ye.getTransfer(G)===Je?($!==Ht||ee!==Jt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function it(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=F,this.setTexture2DArray=H,this.setTexture3D=U,this.setTextureCube=N,this.rebindTextures=qe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=he}function rm(s,e){function t(i,r=vn){let n;const a=Ye.getTransfer(r);if(i===Jt)return s.UNSIGNED_BYTE;if(i===Ma)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ya)return s.UNSIGNED_SHORT_5_5_5_1;if(i===el)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===tl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===jo)return s.BYTE;if(i===Qo)return s.SHORT;if(i===Hi)return s.UNSIGNED_SHORT;if(i===Sa)return s.INT;if(i===Wn)return s.UNSIGNED_INT;if(i===ln)return s.FLOAT;if(i===Ki)return s.HALF_FLOAT;if(i===nl)return s.ALPHA;if(i===il)return s.RGB;if(i===Ht)return s.RGBA;if(i===Gi)return s.DEPTH_COMPONENT;if(i===ki)return s.DEPTH_STENCIL;if(i===rl)return s.RED;if(i===Ea)return s.RED_INTEGER;if(i===sl)return s.RG;if(i===Ta)return s.RG_INTEGER;if(i===Aa)return s.RGBA_INTEGER;if(i===Ar||i===wr||i===br||i===Rr)if(a===Je)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Ar)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===br)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Ar)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wr)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===br)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gs||i===ks||i===Ws||i===Xs)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===Gs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ks)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ws)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xs)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ys||i===qs||i===Ks)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===Ys||i===qs)return a===Je?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Ks)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zs||i===$s||i===Js||i===js||i===Qs||i===ea||i===ta||i===na||i===ia||i===ra||i===sa||i===aa||i===oa||i===la)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Zs)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$s)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Js)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===js)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qs)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ea)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ta)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===na)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ia)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ra)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sa)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===aa)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oa)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===la)return a===Je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ca||i===fa||i===ua)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===ca)return a===Je?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fa)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ua)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ha||i===da||i===pa||i===ma)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===ha)return n.COMPRESSED_RED_RGTC1_EXT;if(i===da)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ma)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vi?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}const sm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,am=`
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

}`;class om{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ml(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new En({vertexShader:sm,fragmentShader:am,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lm extends yi{constructor(e,t){super();const i=this;let r=null,n=1,a=null,o="local-floor",c=1,u=null,f=null,d=null,h=null,l=null,g=null;const v=typeof XRWebGLBinding<"u",p=new om,m={},y=t.getContextAttributes();let w=null,E=null;const _=[],M=[],T=new Ve;let A=null;const S=new Ot;S.viewport=new lt;const x=new Ot;x.viewport=new lt;const b=[S,x],C=new Cf;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=_[X];return J===void 0&&(J=new ds,_[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=_[X];return J===void 0&&(J=new ds,_[X]=J),J.getGripSpace()},this.getHand=function(X){let J=_[X];return J===void 0&&(J=new ds,_[X]=J),J.getHandSpace()};function F(X){const J=M.indexOf(X.inputSource);if(J===-1)return;const oe=_[J];oe!==void 0&&(oe.update(X.inputSource,X.frame,u||a),oe.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",U);for(let X=0;X<_.length;X++){const J=M[X];J!==null&&(M[X]=null,_[X].disconnect(J))}L=null,B=null,p.reset();for(const X in m)delete m[X];e.setRenderTarget(w),l=null,h=null,d=null,r=null,E=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){n=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return h!==null?h:l},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",H),r.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,we=null,de=null;y.depth&&(de=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?ki:Gi,we=y.stencil?Vi:Wn);const Ie={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:n};d=this.getBinding(),h=d.createProjectionLayer(Ie),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new Xn(h.textureWidth,h.textureHeight,{format:Ht,type:Jt,depthTexture:new Sl(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:n};l=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:l}),e.setPixelRatio(1),e.setSize(l.framebufferWidth,l.framebufferHeight,!1),E=new Xn(l.framebufferWidth,l.framebufferHeight,{format:Ht,type:Jt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),De.setContext(r),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(X){for(let J=0;J<X.removed.length;J++){const oe=X.removed[J],we=M.indexOf(oe);we>=0&&(M[we]=null,_[we].disconnect(oe))}for(let J=0;J<X.added.length;J++){const oe=X.added[J];let we=M.indexOf(oe);if(we===-1){for(let Ie=0;Ie<_.length;Ie++)if(Ie>=M.length){M.push(oe),we=Ie;break}else if(M[Ie]===null){M[Ie]=oe,we=Ie;break}if(we===-1)break}const de=_[we];de&&de.connect(oe)}}const N=new W,k=new W;function K(X,J,oe){N.setFromMatrixPosition(J.matrixWorld),k.setFromMatrixPosition(oe.matrixWorld);const we=N.distanceTo(k),de=J.projectionMatrix.elements,Ie=oe.projectionMatrix.elements,qe=de[14]/(de[10]-1),I=de[14]/(de[10]+1),et=(de[9]+1)/de[5],Ue=(de[9]-1)/de[5],Re=(de[8]-1)/de[0],ve=(Ie[8]+1)/Ie[0],Ze=qe*Re,he=qe*ve,Ne=we/(-Re+ve),at=Ne*-Re;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(at),X.translateZ(Ne),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),de[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const it=qe+Ne,D=I+Ne,R=Ze-at,G=he+(we-at),$=et*I/D*it,ee=Ue*I/D*it;X.projectionMatrix.makePerspective(R,G,$,ee,it,D),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Q(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let J=X.near,oe=X.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),C.near=x.near=S.near=J,C.far=x.far=S.far=oe,(L!==C.near||B!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,B=C.far),C.layers.mask=X.layers.mask|6,S.layers.mask=C.layers.mask&3,x.layers.mask=C.layers.mask&5;const we=X.parent,de=C.cameras;Q(C,we);for(let Ie=0;Ie<de.length;Ie++)Q(de[Ie],we);de.length===2?K(C,S,x):C.projectionMatrix.copy(S.projectionMatrix),me(X,C,we)};function me(X,J,oe){oe===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(oe.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=va*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&l===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),l!==null&&l.fixedFoveation!==void 0&&(l.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(X){return m[X]};let Te=null;function ze(X,J){if(f=J.getViewerPose(u||a),g=J,f!==null){const oe=f.views;l!==null&&(e.setRenderTargetFramebuffer(E,l.framebuffer),e.setRenderTarget(E));let we=!1;oe.length!==C.cameras.length&&(C.cameras.length=0,we=!0);for(let I=0;I<oe.length;I++){const et=oe[I];let Ue=null;if(l!==null)Ue=l.getViewport(et);else{const ve=d.getViewSubImage(h,et);Ue=ve.viewport,I===0&&(e.setRenderTargetTextures(E,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(E))}let Re=b[I];Re===void 0&&(Re=new Ot,Re.layers.enable(I),Re.viewport=new lt,b[I]=Re),Re.matrix.fromArray(et.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(et.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),I===0&&(C.matrix.copy(Re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),we===!0&&C.cameras.push(Re)}const de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const I=d.getDepthInformation(oe[0]);I&&I.isValid&&I.texture&&p.init(I,r.renderState)}if(de&&de.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let I=0;I<oe.length;I++){const et=oe[I].camera;if(et){let Ue=m[et];Ue||(Ue=new Ml,m[et]=Ue);const Re=d.getCameraImage(et);Ue.sourceTexture=Re}}}}for(let oe=0;oe<_.length;oe++){const we=M[oe],de=_[oe];we!==null&&de!==void 0&&de.update(we,J,u||a)}Te&&Te(X,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const De=new El;De.setAnimationLoop(ze),this.setAnimationLoop=function(X){Te=X},this.dispose=function(){}}}const Dn=new jt,cm=new ct;function fm(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,pl(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,w,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?n(p,m):m.isMeshToonMaterial?(n(p,m),d(p,m)):m.isMeshPhongMaterial?(n(p,m),f(p,m)):m.isMeshStandardMaterial?(n(p,m),h(p,m),m.isMeshPhysicalMaterial&&l(p,m,E)):m.isMeshMatcapMaterial?(n(p,m),g(p,m)):m.isMeshDepthMaterial?n(p,m):m.isMeshDistanceMaterial?(n(p,m),v(p,m)):m.isMeshNormalMaterial?n(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,y,w):m.isSpriteMaterial?u(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Et&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Et&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),w=y.envMap,E=y.envMapRotation;w&&(p.envMap.value=w,Dn.copy(E),Dn.x*=-1,Dn.y*=-1,Dn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Dn.y*=-1,Dn.z*=-1),p.envMapRotation.value.setFromMatrix4(cm.makeRotationFromEuler(Dn)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function l(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Et&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function um(s,e,t,i){let r={},n={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){const E=w.program;i.uniformBlockBinding(y,E)}function u(y,w){let E=r[y.id];E===void 0&&(g(y),E=f(y),r[y.id]=E,y.addEventListener("dispose",p));const _=w.program;i.updateUBOMapping(y,_);const M=e.render.frame;n[y.id]!==M&&(h(y),n[y.id]=M)}function f(y){const w=d();y.__bindingPointIndex=w;const E=s.createBuffer(),_=y.__size,M=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,_,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,E),E}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const w=r[y.id],E=y.uniforms,_=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let M=0,T=E.length;M<T;M++){const A=Array.isArray(E[M])?E[M]:[E[M]];for(let S=0,x=A.length;S<x;S++){const b=A[S];if(l(b,M,S,_)===!0){const C=b.__offset,L=Array.isArray(b.value)?b.value:[b.value];let B=0;for(let F=0;F<L.length;F++){const H=L[F],U=v(H);typeof H=="number"||typeof H=="boolean"?(b.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,C+B,b.__data)):H.isMatrix3?(b.__data[0]=H.elements[0],b.__data[1]=H.elements[1],b.__data[2]=H.elements[2],b.__data[3]=0,b.__data[4]=H.elements[3],b.__data[5]=H.elements[4],b.__data[6]=H.elements[5],b.__data[7]=0,b.__data[8]=H.elements[6],b.__data[9]=H.elements[7],b.__data[10]=H.elements[8],b.__data[11]=0):(H.toArray(b.__data,B),B+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,C,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function l(y,w,E,_){const M=y.value,T=w+"_"+E;if(_[T]===void 0)return typeof M=="number"||typeof M=="boolean"?_[T]=M:_[T]=M.clone(),!0;{const A=_[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return _[T]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function g(y){const w=y.uniforms;let E=0;const _=16;for(let T=0,A=w.length;T<A;T++){const S=Array.isArray(w[T])?w[T]:[w[T]];for(let x=0,b=S.length;x<b;x++){const C=S[x],L=Array.isArray(C.value)?C.value:[C.value];for(let B=0,F=L.length;B<F;B++){const H=L[B],U=v(H),N=E%_,k=N%U.boundary,K=N+k;E+=k,K!==0&&_-K<U.storage&&(E+=_-K),C.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=E,E+=U.storage}}}const M=E%_;return M>0&&(E+=_-M),y.__size=E,y.__cache={},this}function v(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function p(y){const w=y.target;w.removeEventListener("dispose",p);const E=a.indexOf(w.__bindingPointIndex);a.splice(E,1),s.deleteBuffer(r[w.id]),delete r[w.id],delete n[w.id]}function m(){for(const y in r)s.deleteBuffer(r[y]);a=[],r={},n={}}return{bind:c,update:u,dispose:m}}class hm{constructor(e={}){const{canvas:t=zc(),context:i=null,depth:r=!0,stencil:n=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let l;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");l=i.getContextAttributes().alpha}else l=a;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let _=!1;this._outputColorSpace=yt;let M=0,T=0,A=null,S=-1,x=null;const b=new lt,C=new lt;let L=null;const B=new We(0);let F=0,H=t.width,U=t.height,N=1,k=null,K=null;const Q=new lt(0,0,H,U),me=new lt(0,0,H,U);let Te=!1;const ze=new Pa;let De=!1,X=!1;const J=new ct,oe=new W,we=new lt,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function qe(){return A===null?N:1}let I=i;function et(P,z){return t.getContext(P,z)}try{const P={alpha:!0,depth:r,stencil:n,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xa}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",te,!1),I===null){const z="webgl2";if(I=et(z,P),I===null)throw et(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ue,Re,ve,Ze,he,Ne,at,it,D,R,G,$,ee,Z,_e,se,Me,ye,ie,ue,Pe,Ee,ce,Oe;function O(){Ue=new yd(I),Ue.init(),Ee=new rm(I,Ue),Re=new md(I,Ue,e,Ee),ve=new nm(I,Ue),Re.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),Ze=new Ad(I),he=new kp,Ne=new im(I,Ue,ve,he,Re,Ee,Ze),at=new vd(E),it=new Md(E),D=new Df(I),ce=new dd(I,D),R=new Ed(I,D,Ze,ce),G=new bd(I,R,D,Ze),ie=new wd(I,Re,Ne),se=new gd(he),$=new Gp(E,at,it,Ue,Re,ce,se),ee=new fm(E,he),Z=new Xp,_e=new Jp(Ue),ye=new hd(E,at,it,ve,G,l,c),Me=new em(E,G,Re),Oe=new um(I,Ze,Re,ve),ue=new pd(I,Ue,Ze),Pe=new Td(I,Ue,Ze),Ze.programs=$.programs,E.capabilities=Re,E.extensions=Ue,E.properties=he,E.renderLists=Z,E.shadowMap=Me,E.state=ve,E.info=Ze}O();const re=new lm(E,I);this.xr=re,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const P=Ue.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ue.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(P){P!==void 0&&(N=P,this.setSize(H,U,!1))},this.getSize=function(P){return P.set(H,U)},this.setSize=function(P,z,Y=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=P,U=z,t.width=Math.floor(P*N),t.height=Math.floor(z*N),Y===!0&&(t.style.width=P+"px",t.style.height=z+"px"),this.setViewport(0,0,P,z)},this.getDrawingBufferSize=function(P){return P.set(H*N,U*N).floor()},this.setDrawingBufferSize=function(P,z,Y){H=P,U=z,N=Y,t.width=Math.floor(P*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,P,z)},this.getCurrentViewport=function(P){return P.copy(b)},this.getViewport=function(P){return P.copy(Q)},this.setViewport=function(P,z,Y,q){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,z,Y,q),ve.viewport(b.copy(Q).multiplyScalar(N).round())},this.getScissor=function(P){return P.copy(me)},this.setScissor=function(P,z,Y,q){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,z,Y,q),ve.scissor(C.copy(me).multiplyScalar(N).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(P){ve.setScissorTest(Te=P)},this.setOpaqueSort=function(P){k=P},this.setTransparentSort=function(P){K=P},this.getClearColor=function(P){return P.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(P=!0,z=!0,Y=!0){let q=0;if(P){let V=!1;if(A!==null){const ne=A.texture.format;V=ne===Aa||ne===Ta||ne===Ea}if(V){const ne=A.texture.type,fe=ne===Jt||ne===Wn||ne===Hi||ne===Vi||ne===Ma||ne===ya,xe=ye.getClearColor(),pe=ye.getClearAlpha(),Ce=xe.r,Le=xe.g,Ae=xe.b;fe?(g[0]=Ce,g[1]=Le,g[2]=Ae,g[3]=pe,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ce,v[1]=Le,v[2]=Ae,v[3]=pe,I.clearBufferiv(I.COLOR,0,v))}else q|=I.COLOR_BUFFER_BIT}z&&(q|=I.DEPTH_BUFFER_BIT),Y&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",te,!1),ye.dispose(),Z.dispose(),_e.dispose(),he.dispose(),at.dispose(),it.dispose(),G.dispose(),ce.dispose(),Oe.dispose(),$.dispose(),re.dispose(),re.removeEventListener("sessionstart",Wt),re.removeEventListener("sessionend",za),Tn.stop()};function ae(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const P=Ze.autoReset,z=Me.enabled,Y=Me.autoUpdate,q=Me.needsUpdate,V=Me.type;O(),Ze.autoReset=P,Me.enabled=z,Me.autoUpdate=Y,Me.needsUpdate=q,Me.type=V}function te(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function j(P){const z=P.target;z.removeEventListener("dispose",j),Se(z)}function Se(P){Fe(P),he.remove(P)}function Fe(P){const z=he.get(P).programs;z!==void 0&&(z.forEach(function(Y){$.releaseProgram(Y)}),P.isShaderMaterial&&$.releaseShaderCache(P))}this.renderBufferDirect=function(P,z,Y,q,V,ne){z===null&&(z=de);const fe=V.isMesh&&V.matrixWorld.determinant()<0,xe=Ul(P,z,Y,q,V);ve.setMaterial(q,fe);let pe=Y.index,Ce=1;if(q.wireframe===!0){if(pe=R.getWireframeAttribute(Y),pe===void 0)return;Ce=2}const Le=Y.drawRange,Ae=Y.attributes.position;let Ge=Le.start*Ce,$e=(Le.start+Le.count)*Ce;ne!==null&&(Ge=Math.max(Ge,ne.start*Ce),$e=Math.min($e,(ne.start+ne.count)*Ce)),pe!==null?(Ge=Math.max(Ge,0),$e=Math.min($e,pe.count)):Ae!=null&&(Ge=Math.max(Ge,0),$e=Math.min($e,Ae.count));const ot=$e-Ge;if(ot<0||ot===1/0)return;ce.setup(V,q,xe,Y,pe);let nt,Qe=ue;if(pe!==null&&(nt=D.get(pe),Qe=Pe,Qe.setIndex(nt)),V.isMesh)q.wireframe===!0?(ve.setLineWidth(q.wireframeLinewidth*qe()),Qe.setMode(I.LINES)):Qe.setMode(I.TRIANGLES);else if(V.isLine){let be=q.linewidth;be===void 0&&(be=1),ve.setLineWidth(be*qe()),V.isLineSegments?Qe.setMode(I.LINES):V.isLineLoop?Qe.setMode(I.LINE_LOOP):Qe.setMode(I.LINE_STRIP)}else V.isPoints?Qe.setMode(I.POINTS):V.isSprite&&Qe.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Xi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qe.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))Qe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const be=V._multiDrawStarts,rt=V._multiDrawCounts,Xe=V._multiDrawCount,Tt=pe?D.get(pe).bytesPerElement:1,qn=he.get(q).currentProgram.getUniforms();for(let At=0;At<Xe;At++)qn.setValue(I,"_gl_DrawID",At),Qe.render(be[At]/Tt,rt[At])}else if(V.isInstancedMesh)Qe.renderInstances(Ge,ot,V.count);else if(Y.isInstancedBufferGeometry){const be=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,rt=Math.min(Y.instanceCount,be);Qe.renderInstances(Ge,ot,rt)}else Qe.render(Ge,ot)};function tt(P,z,Y){P.transparent===!0&&P.side===on&&P.forceSinglePass===!1?(P.side=Et,P.needsUpdate=!0,Qi(P,z,Y),P.side=yn,P.needsUpdate=!0,Qi(P,z,Y),P.side=on):Qi(P,z,Y)}this.compile=function(P,z,Y=null){Y===null&&(Y=P),m=_e.get(Y),m.init(z),w.push(m),Y.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),P!==Y&&P.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const q=new Set;return P.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ne=V.material;if(ne)if(Array.isArray(ne))for(let fe=0;fe<ne.length;fe++){const xe=ne[fe];tt(xe,Y,V),q.add(xe)}else tt(ne,Y,V),q.add(ne)}),m=w.pop(),q},this.compileAsync=function(P,z,Y=null){const q=this.compile(P,z,Y);return new Promise(V=>{function ne(){if(q.forEach(function(fe){he.get(fe).currentProgram.isReady()&&q.delete(fe)}),q.size===0){V(P);return}setTimeout(ne,10)}Ue.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Ke=null;function Qt(P){Ke&&Ke(P)}function Wt(){Tn.stop()}function za(){Tn.start()}const Tn=new El;Tn.setAnimationLoop(Qt),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(P){Ke=P,re.setAnimationLoop(P),P===null?Tn.stop():Tn.start()},re.addEventListener("sessionstart",Wt),re.addEventListener("sessionend",za),this.render=function(P,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(z),z=re.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,z,A),m=_e.get(P,w.length),m.init(z),w.push(m),J.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ze.setFromProjectionMatrix(J,Kt,z.reversedDepth),X=this.localClippingEnabled,De=se.init(this.clippingPlanes,X),p=Z.get(P,y.length),p.init(),y.push(p),re.enabled===!0&&re.isPresenting===!0){const ne=E.xr.getDepthSensingMesh();ne!==null&&Vr(ne,z,-1/0,E.sortObjects)}Vr(P,z,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(k,K),Ie=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ie&&ye.addToRenderList(p,P),this.info.render.frame++,De===!0&&se.beginShadows();const Y=m.state.shadowsArray;Me.render(Y,P,z),De===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,V=p.transmissive;if(m.setupLights(),z.isArrayCamera){const ne=z.cameras;if(V.length>0)for(let fe=0,xe=ne.length;fe<xe;fe++){const pe=ne[fe];Va(q,V,P,pe)}Ie&&ye.render(P);for(let fe=0,xe=ne.length;fe<xe;fe++){const pe=ne[fe];Ha(p,P,pe,pe.viewport)}}else V.length>0&&Va(q,V,P,z),Ie&&ye.render(P),Ha(p,P,z);A!==null&&T===0&&(Ne.updateMultisampleRenderTarget(A),Ne.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(E,P,z),ce.resetDefaultState(),S=-1,x=null,w.pop(),w.length>0?(m=w[w.length-1],De===!0&&se.setGlobalState(E.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Vr(P,z,Y,q){if(P.visible===!1)return;if(P.layers.test(z.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(z);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ze.intersectsSprite(P)){q&&we.setFromMatrixPosition(P.matrixWorld).applyMatrix4(J);const fe=G.update(P),xe=P.material;xe.visible&&p.push(P,fe,xe,Y,we.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ze.intersectsObject(P))){const fe=G.update(P),xe=P.material;if(q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),we.copy(P.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),we.copy(fe.boundingSphere.center)),we.applyMatrix4(P.matrixWorld).applyMatrix4(J)),Array.isArray(xe)){const pe=fe.groups;for(let Ce=0,Le=pe.length;Ce<Le;Ce++){const Ae=pe[Ce],Ge=xe[Ae.materialIndex];Ge&&Ge.visible&&p.push(P,fe,Ge,Y,we.z,Ae)}}else xe.visible&&p.push(P,fe,xe,Y,we.z,null)}}const ne=P.children;for(let fe=0,xe=ne.length;fe<xe;fe++)Vr(ne[fe],z,Y,q)}function Ha(P,z,Y,q){const V=P.opaque,ne=P.transmissive,fe=P.transparent;m.setupLightsView(Y),De===!0&&se.setGlobalState(E.clippingPlanes,Y),q&&ve.viewport(b.copy(q)),V.length>0&&ji(V,z,Y),ne.length>0&&ji(ne,z,Y),fe.length>0&&ji(fe,z,Y),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Va(P,z,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Xn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?Ki:Jt,minFilter:Hn,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));const ne=m.state.transmissionRenderTarget[q.id],fe=q.viewport||b;ne.setSize(fe.z*E.transmissionResolutionScale,fe.w*E.transmissionResolutionScale);const xe=E.getRenderTarget(),pe=E.getActiveCubeFace(),Ce=E.getActiveMipmapLevel();E.setRenderTarget(ne),E.getClearColor(B),F=E.getClearAlpha(),F<1&&E.setClearColor(16777215,.5),E.clear(),Ie&&ye.render(Y);const Le=E.toneMapping;E.toneMapping=Sn;const Ae=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),De===!0&&se.setGlobalState(E.clippingPlanes,q),ji(P,Y,q),Ne.updateMultisampleRenderTarget(ne),Ne.updateRenderTargetMipmap(ne),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let $e=0,ot=z.length;$e<ot;$e++){const nt=z[$e],Qe=nt.object,be=nt.geometry,rt=nt.material,Xe=nt.group;if(rt.side===on&&Qe.layers.test(q.layers)){const Tt=rt.side;rt.side=Et,rt.needsUpdate=!0,Ga(Qe,Y,q,be,rt,Xe),rt.side=Tt,rt.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ne.updateMultisampleRenderTarget(ne),Ne.updateRenderTargetMipmap(ne))}E.setRenderTarget(xe,pe,Ce),E.setClearColor(B,F),Ae!==void 0&&(q.viewport=Ae),E.toneMapping=Le}function ji(P,z,Y){const q=z.isScene===!0?z.overrideMaterial:null;for(let V=0,ne=P.length;V<ne;V++){const fe=P[V],xe=fe.object,pe=fe.geometry,Ce=fe.group;let Le=fe.material;Le.allowOverride===!0&&q!==null&&(Le=q),xe.layers.test(Y.layers)&&Ga(xe,z,Y,pe,Le,Ce)}}function Ga(P,z,Y,q,V,ne){P.onBeforeRender(E,z,Y,q,V,ne),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),V.onBeforeRender(E,z,Y,q,P,ne),V.transparent===!0&&V.side===on&&V.forceSinglePass===!1?(V.side=Et,V.needsUpdate=!0,E.renderBufferDirect(Y,z,q,V,P,ne),V.side=yn,V.needsUpdate=!0,E.renderBufferDirect(Y,z,q,V,P,ne),V.side=on):E.renderBufferDirect(Y,z,q,V,P,ne),P.onAfterRender(E,z,Y,q,V,ne)}function Qi(P,z,Y){z.isScene!==!0&&(z=de);const q=he.get(P),V=m.state.lights,ne=m.state.shadowsArray,fe=V.state.version,xe=$.getParameters(P,V.state,ne,z,Y),pe=$.getProgramCacheKey(xe);let Ce=q.programs;q.environment=P.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(P.isMeshStandardMaterial?it:at).get(P.envMap||q.environment),q.envMapRotation=q.environment!==null&&P.envMap===null?z.environmentRotation:P.envMapRotation,Ce===void 0&&(P.addEventListener("dispose",j),Ce=new Map,q.programs=Ce);let Le=Ce.get(pe);if(Le!==void 0){if(q.currentProgram===Le&&q.lightsStateVersion===fe)return Wa(P,xe),Le}else xe.uniforms=$.getUniforms(P),P.onBeforeCompile(xe,E),Le=$.acquireProgram(xe,pe),Ce.set(pe,Le),q.uniforms=xe.uniforms;const Ae=q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ae.clippingPlanes=se.uniform),Wa(P,xe),q.needsLights=Fl(P),q.lightsStateVersion=fe,q.needsLights&&(Ae.ambientLightColor.value=V.state.ambient,Ae.lightProbe.value=V.state.probe,Ae.directionalLights.value=V.state.directional,Ae.directionalLightShadows.value=V.state.directionalShadow,Ae.spotLights.value=V.state.spot,Ae.spotLightShadows.value=V.state.spotShadow,Ae.rectAreaLights.value=V.state.rectArea,Ae.ltc_1.value=V.state.rectAreaLTC1,Ae.ltc_2.value=V.state.rectAreaLTC2,Ae.pointLights.value=V.state.point,Ae.pointLightShadows.value=V.state.pointShadow,Ae.hemisphereLights.value=V.state.hemi,Ae.directionalShadowMap.value=V.state.directionalShadowMap,Ae.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ae.spotShadowMap.value=V.state.spotShadowMap,Ae.spotLightMatrix.value=V.state.spotLightMatrix,Ae.spotLightMap.value=V.state.spotLightMap,Ae.pointShadowMap.value=V.state.pointShadowMap,Ae.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Le,q.uniformsList=null,Le}function ka(P){if(P.uniformsList===null){const z=P.currentProgram.getUniforms();P.uniformsList=Cr.seqWithValue(z.seq,P.uniforms)}return P.uniformsList}function Wa(P,z){const Y=he.get(P);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Ul(P,z,Y,q,V){z.isScene!==!0&&(z=de),Ne.resetTextureUnits();const ne=z.fog,fe=q.isMeshStandardMaterial?z.environment:null,xe=A===null?E.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Si,pe=(q.isMeshStandardMaterial?it:at).get(q.envMap||fe),Ce=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Le=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ae=!!Y.morphAttributes.position,Ge=!!Y.morphAttributes.normal,$e=!!Y.morphAttributes.color;let ot=Sn;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ot=E.toneMapping);const nt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Qe=nt!==void 0?nt.length:0,be=he.get(q),rt=m.state.lights;if(De===!0&&(X===!0||P!==x)){const _t=P===x&&q.id===S;se.setState(q,P,_t)}let Xe=!1;q.version===be.__version?(be.needsLights&&be.lightsStateVersion!==rt.state.version||be.outputColorSpace!==xe||V.isBatchedMesh&&be.batching===!1||!V.isBatchedMesh&&be.batching===!0||V.isBatchedMesh&&be.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&be.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&be.instancing===!1||!V.isInstancedMesh&&be.instancing===!0||V.isSkinnedMesh&&be.skinning===!1||!V.isSkinnedMesh&&be.skinning===!0||V.isInstancedMesh&&be.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&be.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&be.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&be.instancingMorph===!1&&V.morphTexture!==null||be.envMap!==pe||q.fog===!0&&be.fog!==ne||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==se.numPlanes||be.numIntersection!==se.numIntersection)||be.vertexAlphas!==Ce||be.vertexTangents!==Le||be.morphTargets!==Ae||be.morphNormals!==Ge||be.morphColors!==$e||be.toneMapping!==ot||be.morphTargetsCount!==Qe)&&(Xe=!0):(Xe=!0,be.__version=q.version);let Tt=be.currentProgram;Xe===!0&&(Tt=Qi(q,z,V));let qn=!1,At=!1,bi=!1;const st=Tt.getUniforms(),Rt=be.uniforms;if(ve.useProgram(Tt.program)&&(qn=!0,At=!0,bi=!0),q.id!==S&&(S=q.id,At=!0),qn||x!==P){ve.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),st.setValue(I,"projectionMatrix",P.projectionMatrix),st.setValue(I,"viewMatrix",P.matrixWorldInverse);const Mt=st.map.cameraPosition;Mt!==void 0&&Mt.setValue(I,oe.setFromMatrixPosition(P.matrixWorld)),Re.logarithmicDepthBuffer&&st.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&st.setValue(I,"isOrthographic",P.isOrthographicCamera===!0),x!==P&&(x=P,At=!0,bi=!0)}if(V.isSkinnedMesh){st.setOptional(I,V,"bindMatrix"),st.setOptional(I,V,"bindMatrixInverse");const _t=V.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),st.setValue(I,"boneTexture",_t.boneTexture,Ne))}V.isBatchedMesh&&(st.setOptional(I,V,"batchingTexture"),st.setValue(I,"batchingTexture",V._matricesTexture,Ne),st.setOptional(I,V,"batchingIdTexture"),st.setValue(I,"batchingIdTexture",V._indirectTexture,Ne),st.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&st.setValue(I,"batchingColorTexture",V._colorsTexture,Ne));const Ct=Y.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&ie.update(V,Y,Tt),(At||be.receiveShadow!==V.receiveShadow)&&(be.receiveShadow=V.receiveShadow,st.setValue(I,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Rt.envMap.value=pe,Rt.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(Rt.envMapIntensity.value=z.environmentIntensity),At&&(st.setValue(I,"toneMappingExposure",E.toneMappingExposure),be.needsLights&&Nl(Rt,bi),ne&&q.fog===!0&&ee.refreshFogUniforms(Rt,ne),ee.refreshMaterialUniforms(Rt,q,N,U,m.state.transmissionRenderTarget[P.id]),Cr.upload(I,ka(be),Rt,Ne)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Cr.upload(I,ka(be),Rt,Ne),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&st.setValue(I,"center",V.center),st.setValue(I,"modelViewMatrix",V.modelViewMatrix),st.setValue(I,"normalMatrix",V.normalMatrix),st.setValue(I,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const _t=q.uniformsGroups;for(let Mt=0,Gr=_t.length;Mt<Gr;Mt++){const An=_t[Mt];Oe.update(An,Tt),Oe.bind(An,Tt)}}return Tt}function Nl(P,z){P.ambientLightColor.needsUpdate=z,P.lightProbe.needsUpdate=z,P.directionalLights.needsUpdate=z,P.directionalLightShadows.needsUpdate=z,P.pointLights.needsUpdate=z,P.pointLightShadows.needsUpdate=z,P.spotLights.needsUpdate=z,P.spotLightShadows.needsUpdate=z,P.rectAreaLights.needsUpdate=z,P.hemisphereLights.needsUpdate=z}function Fl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,z,Y){const q=he.get(P);q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),he.get(P.texture).__webglTexture=z,he.get(P.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,z){const Y=he.get(P);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};const Ol=I.createFramebuffer();this.setRenderTarget=function(P,z=0,Y=0){A=P,M=z,T=Y;let q=!0,V=null,ne=!1,fe=!1;if(P){const pe=he.get(P);if(pe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(pe.__webglFramebuffer===void 0)Ne.setupRenderTarget(P);else if(pe.__hasExternalTextures)Ne.rebindTextures(P,he.get(P.texture).__webglTexture,he.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ae=P.depthTexture;if(pe.__boundDepthTexture!==Ae){if(Ae!==null&&he.has(Ae)&&(P.width!==Ae.image.width||P.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(P)}}const Ce=P.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(fe=!0);const Le=he.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Le[z])?V=Le[z][Y]:V=Le[z],ne=!0):P.samples>0&&Ne.useMultisampledRTT(P)===!1?V=he.get(P).__webglMultisampledFramebuffer:Array.isArray(Le)?V=Le[Y]:V=Le,b.copy(P.viewport),C.copy(P.scissor),L=P.scissorTest}else b.copy(Q).multiplyScalar(N).floor(),C.copy(me).multiplyScalar(N).floor(),L=Te;if(Y!==0&&(V=Ol),ve.bindFramebuffer(I.FRAMEBUFFER,V)&&q&&ve.drawBuffers(P,V),ve.viewport(b),ve.scissor(C),ve.setScissorTest(L),ne){const pe=he.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe.__webglTexture,Y)}else if(fe){const pe=z;for(let Ce=0;Ce<P.textures.length;Ce++){const Le=he.get(P.textures[Ce]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ce,Le.__webglTexture,Y,pe)}}else if(P!==null&&Y!==0){const pe=he.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pe.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(P,z,Y,q,V,ne,fe,xe=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=he.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&fe!==void 0&&(pe=pe[fe]),pe){ve.bindFramebuffer(I.FRAMEBUFFER,pe);try{const Ce=P.textures[xe],Le=Ce.format,Ae=Ce.type;if(!Re.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=P.width-q&&Y>=0&&Y<=P.height-V&&(P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xe),I.readPixels(z,Y,q,V,Ee.convert(Le),Ee.convert(Ae),ne))}finally{const Ce=A!==null?he.get(A).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(P,z,Y,q,V,ne,fe,xe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=he.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&fe!==void 0&&(pe=pe[fe]),pe)if(z>=0&&z<=P.width-q&&Y>=0&&Y<=P.height-V){ve.bindFramebuffer(I.FRAMEBUFFER,pe);const Ce=P.textures[xe],Le=Ce.format,Ae=Ce.type;if(!Re.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ge=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xe),I.readPixels(z,Y,q,V,Ee.convert(Le),Ee.convert(Ae),0);const $e=A!==null?he.get(A).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,$e);const ot=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Hc(I,ot,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(Ge),I.deleteSync(ot),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,z=null,Y=0){const q=Math.pow(2,-Y),V=Math.floor(P.image.width*q),ne=Math.floor(P.image.height*q),fe=z!==null?z.x:0,xe=z!==null?z.y:0;Ne.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,Y,0,0,fe,xe,V,ne),ve.unbindTexture()};const Bl=I.createFramebuffer(),zl=I.createFramebuffer();this.copyTextureToTexture=function(P,z,Y=null,q=null,V=0,ne=null){ne===null&&(V!==0?(Xi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=V,V=0):ne=0);let fe,xe,pe,Ce,Le,Ae,Ge,$e,ot;const nt=P.isCompressedTexture?P.mipmaps[ne]:P.image;if(Y!==null)fe=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,pe=Y.isBox3?Y.max.z-Y.min.z:1,Ce=Y.min.x,Le=Y.min.y,Ae=Y.isBox3?Y.min.z:0;else{const Ct=Math.pow(2,-V);fe=Math.floor(nt.width*Ct),xe=Math.floor(nt.height*Ct),P.isDataArrayTexture?pe=nt.depth:P.isData3DTexture?pe=Math.floor(nt.depth*Ct):pe=1,Ce=0,Le=0,Ae=0}q!==null?(Ge=q.x,$e=q.y,ot=q.z):(Ge=0,$e=0,ot=0);const Qe=Ee.convert(z.format),be=Ee.convert(z.type);let rt;z.isData3DTexture?(Ne.setTexture3D(z,0),rt=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ne.setTexture2DArray(z,0),rt=I.TEXTURE_2D_ARRAY):(Ne.setTexture2D(z,0),rt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);const Xe=I.getParameter(I.UNPACK_ROW_LENGTH),Tt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),qn=I.getParameter(I.UNPACK_SKIP_PIXELS),At=I.getParameter(I.UNPACK_SKIP_ROWS),bi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,nt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,nt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ce),I.pixelStorei(I.UNPACK_SKIP_ROWS,Le),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ae);const st=P.isDataArrayTexture||P.isData3DTexture,Rt=z.isDataArrayTexture||z.isData3DTexture;if(P.isDepthTexture){const Ct=he.get(P),_t=he.get(z),Mt=he.get(Ct.__renderTarget),Gr=he.get(_t.__renderTarget);ve.bindFramebuffer(I.READ_FRAMEBUFFER,Mt.__webglFramebuffer),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,Gr.__webglFramebuffer);for(let An=0;An<pe;An++)st&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,he.get(P).__webglTexture,V,Ae+An),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,he.get(z).__webglTexture,ne,ot+An)),I.blitFramebuffer(Ce,Le,fe,xe,Ge,$e,fe,xe,I.DEPTH_BUFFER_BIT,I.NEAREST);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||P.isRenderTargetTexture||he.has(P)){const Ct=he.get(P),_t=he.get(z);ve.bindFramebuffer(I.READ_FRAMEBUFFER,Bl),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,zl);for(let Mt=0;Mt<pe;Mt++)st?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.__webglTexture,V,Ae+Mt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ct.__webglTexture,V),Rt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.__webglTexture,ne,ot+Mt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,ne),V!==0?I.blitFramebuffer(Ce,Le,fe,xe,Ge,$e,fe,xe,I.COLOR_BUFFER_BIT,I.NEAREST):Rt?I.copyTexSubImage3D(rt,ne,Ge,$e,ot+Mt,Ce,Le,fe,xe):I.copyTexSubImage2D(rt,ne,Ge,$e,Ce,Le,fe,xe);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Rt?P.isDataTexture||P.isData3DTexture?I.texSubImage3D(rt,ne,Ge,$e,ot,fe,xe,pe,Qe,be,nt.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(rt,ne,Ge,$e,ot,fe,xe,pe,Qe,nt.data):I.texSubImage3D(rt,ne,Ge,$e,ot,fe,xe,pe,Qe,be,nt):P.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ne,Ge,$e,fe,xe,Qe,be,nt.data):P.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ne,Ge,$e,nt.width,nt.height,Qe,nt.data):I.texSubImage2D(I.TEXTURE_2D,ne,Ge,$e,fe,xe,Qe,be,nt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Xe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Tt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,qn),I.pixelStorei(I.UNPACK_SKIP_ROWS,At),I.pixelStorei(I.UNPACK_SKIP_IMAGES,bi),ne===0&&z.generateMipmaps&&I.generateMipmap(rt),ve.unbindTexture()},this.initRenderTarget=function(P){he.get(P).__webglFramebuffer===void 0&&Ne.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ne.setTextureCube(P,0):P.isData3DTexture?Ne.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ne.setTexture2DArray(P,0):Ne.setTexture2D(P,0),ve.unbindTexture()},this.resetState=function(){M=0,T=0,A=null,ve.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}}const Ni=new W;function Dt(s,e,t,i,r,n){const a=2*Math.PI*r/4,o=Math.max(n-2*r,0),c=Math.PI/4;Ni.copy(e),Ni[i]=0,Ni.normalize();const u=.5*a/(a+o),f=1-Ni.angleTo(s)/c;return Math.sign(Ni[t])===1?f*u:o/(a+o)+u+u*(1-f)}class Na extends Ti{constructor(e=1,t=1,i=1,r=2,n=.1){const a=r*2+1;if(n=Math.min(e/2,t/2,i/2,n),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:n},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new W,u=new W,f=new W(e,t,i).divideScalar(2).subScalar(n),d=this.attributes.position.array,h=this.attributes.normal.array,l=this.attributes.uv.array,g=d.length/6,v=new W,p=.5/a;for(let m=0,y=0;m<d.length;m+=3,y+=2)switch(c.fromArray(d,m),u.copy(c),u.x-=Math.sign(u.x)*p,u.y-=Math.sign(u.y)*p,u.z-=Math.sign(u.z)*p,u.normalize(),d[m+0]=f.x*Math.sign(c.x)+u.x*n,d[m+1]=f.y*Math.sign(c.y)+u.y*n,d[m+2]=f.z*Math.sign(c.z)+u.z*n,h[m+0]=u.x,h[m+1]=u.y,h[m+2]=u.z,Math.floor(m/g)){case 0:v.set(1,0,0),l[y+0]=Dt(v,u,"z","y",n,i),l[y+1]=1-Dt(v,u,"y","z",n,t);break;case 1:v.set(-1,0,0),l[y+0]=1-Dt(v,u,"z","y",n,i),l[y+1]=1-Dt(v,u,"y","z",n,t);break;case 2:v.set(0,1,0),l[y+0]=1-Dt(v,u,"x","z",n,e),l[y+1]=Dt(v,u,"z","x",n,i);break;case 3:v.set(0,-1,0),l[y+0]=1-Dt(v,u,"x","z",n,e),l[y+1]=1-Dt(v,u,"z","x",n,i);break;case 4:v.set(0,0,1),l[y+0]=1-Dt(v,u,"x","y",n,e),l[y+1]=1-Dt(v,u,"y","x",n,t);break;case 5:v.set(0,0,-1),l[y+0]=Dt(v,u,"x","y",n,e),l[y+1]=1-Dt(v,u,"y","x",n,t);break}}static fromJSON(e){return new Na(e.width,e.height,e.depth,e.segments,e.radius)}}const dm="/games/wobble-worlds/assets/cast-Bc1gRT7l.webp",pm=new Da(1,20,14),mm=new Na(2,2,2,2,.4),Ts=new Map;function Br(s,e=0,t=0,i=0){const r=new Fi;return s.add(r),r.position.set(e,t,i),r}function _n(s,e,t,i,r,n,a=n,o=n,c=!1){Ts.has(e)||Ts.set(e,new _f({color:e,roughness:.82}));const u=new Vt(c?mm:pm,Ts.get(e));return u.position.set(t,i,r),u.scale.set(n,a,o),s.add(u),u}const gm="#361847",As=new Map;function vm(s,e,t=0){if(!As.has(e)){const r=document.createElement("canvas");r.width=r.height=160;const n=r.getContext("2d");n.font="1000 116px sans-serif",n.textAlign="center",n.lineJoin="round",n.lineWidth=17,n.strokeStyle=gm,n.strokeText(String(e),80,122),n.fillStyle="white",n.fillText(String(e),80,122);const a=new xl(r);a.colorSpace=yt,As.set(e,new Ca({map:a,depthTest:!1}))}const i=new _l(As.get(e));i.position.y=t,i.scale.setScalar(1.1),i.renderOrder=5,s.add(i)}const Rl=new Tf().load(dm,()=>{for(const s of Pr.values())s.map.needsUpdate=!0});Rl.colorSpace=yt;const _m={dragon:[10,8,450,370],frog:[459,30,800,384],orange:[818,7,1235,383],tower:[65,396,406,798],flame:[465,405,785,788],rocket:[854,406,1202,797],fuel:[87,824,352,1217],pink:[406,823,801,1209],blue:[806,820,1249,1215]},Ur=document.createElement("canvas");Ur.width=Ur.height=128;const Fa=Ur.getContext("2d"),zr=Fa.createRadialGradient(64,64,0,64,64,64);zr.addColorStop(0,"#1d1036ad");zr.addColorStop(.58,"#29132e66");zr.addColorStop(1,"#29132e00");Fa.fillStyle=zr;Fa.fillRect(0,0,128,128);const xm=new Ca({map:new xl(Ur),depthWrite:!1}),Sm=new Ji,Pr=new Map;function ws(s,e,t){const[i,r,n,a]=_m[e],o=t*(n-i)/(a-r);if(!Pr.has(e)){const f=Rl.clone();f.repeat.set((n-i)/1254,(a-r)/1254),f.offset.set(i/1254,1-a/1254),f.generateMipmaps=!1,f.minFilter=zt,Pr.set(e,new Ra({map:f,transparent:!0,alphaTest:.06}))}const c=new _l(xm);c.scale.set(o*1.22,t*.24,1),c.position.set(.04,-t*.45,-.1),c.name="shadow",s.add(c);const u=new Vt(Sm,Pr.get(e));u.scale.set(o,t,1),s.add(u)}const Mm=[[],[[[],[6,4]],[[],[3,5,2]],[[],[2,1,4,3]],[[],[7,6,3,4]],[[],[5,3,6,2,4]]],[[[2],[1,2]],[[2],[3,1,2]],[[3],[2,-1,3]],[[2],[4,1,-2,2]],[[3],[4,-2,2,1]]],[[[4],[1,3]],[[6],[2,3,1]],[[4,5],[2,4,3]],[[7,5],[3,5,1,3]],[[6,8,4],[4,5,3,2,4]]]];function ym(s,e,t){return s===1?e+t>10?null:(e+t)%10:s===2?t<e&&e+t>0?e+t:null:t>e?null:e-t}const Em="/games/wobble-worlds/assets/lands-CaL_BfWp.webp";let Bi;const Yi=new hm({antialias:!0,alpha:!0}),Yn=Yi.domElement;document.body.prepend(Yn);const Hr=new df,Lt=new Ia(-7,7,5,-5,.1,100);Lt.position.z=30;const Cl=new Rf("#fff1cb",2.2);Cl.position.set(-5,9,6);Hr.add(Cl,new Af("#fffaff","#ffc3eb",1.8));const gi=Br(Hr),qi=Br(Hr);function Pl(){const s=innerWidth/innerHeight;Lt.top=Math.max(5,6.6/s),Lt.bottom=-Lt.top,Lt.right=Lt.top*s,Lt.left=-Lt.right,Lt.updateProjectionMatrix(),Yi.setPixelRatio(Math.min(devicePixelRatio,2)),Yi.setSize(innerWidth,innerHeight)}Pl();window.onresize=Pl;const zi=document.querySelector("header"),Oa=document.querySelector("nav"),bs=document.querySelector("footer");let Bn;function Vn(s,e,t=0){if(!Bn)return;const i=Bn.createOscillator(),r=Bn.createGain(),n=Bn.currentTime+t;i.type="triangle",i.frequency.setValueAtTime(s,n),i.frequency.exponentialRampToValueAtTime(e,n+.19),r.gain.setValueAtTime(.14,n),r.gain.exponentialRampToValueAtTime(.001,n+.31),i.connect(r).connect(Bn.destination),i.start(n),i.stop(n+.32)}let Bt=-1,Nr=0,qt=[],$t,kn=!1,Dl=0;const Tm=["#ff5647","#54d83e","#ed63ad","#32b9ff","#ffaf22"];function Am(s,e,t,i=!1){const r=Br(gi,s,e);return qt.push({g:r,x:s,y:e,n:t,target:i}),r}function Ll(s){const{g:e,n:t,target:i}=s;e.clear();const r=Br(e);let n=0;if(Bt===1){const a=2.2+t*.095;ws(r,"frog",a),n=-a*.286}else if(Bt===2)if(t<0)_n(r,"#7126aa",0,0,0,.68),_n(r,"#bdf145",0,.66,0,.15,.29,.12).rotation.z=-.6;else{const a=i?2.36+t*.072:1.88;ws(r,i?"orange":t%2?"blue":"pink",a),n=-a*.27}else ws(r,i?"rocket":"fuel",i?3.12:2.1),n=i?.12:-.14;vm(e,t,n)}let Gn;function wi(s,e=0){if(Bi?.stop(),Bi=void 0,Yn.style.visibility=s===0?"hidden":"visible",Bt=s,Nr=e,kn=!1,$t=void 0,Gn=void 0,gi.scale.setScalar(1),gi.position.set(0,0,0),gi.clear(),qi.clear(),qt=[],Dl=performance.now(),zi.hidden=s>=0,Oa.hidden=s<0,bs.replaceChildren(),bs.classList.toggle("dragon",s===0),s<0){document.body.style.background="",zi.style.transform="";return}document.body.style.background="url("+Em+") "+s%2*100+"% "+(s<2?0:100)+"% / 200.6% 200.6% no-repeat";for(let i=0;i<5;i++){const r=document.createElement("i");i<=e&&(r.style.background="#ffce31"),bs.append(r)}if(s===0){Bi=$l(e,Vn,wi);return}Mm[s][e].forEach((i,r)=>i.forEach((n,a)=>{const o=s===1,c=o?Math.ceil(i.length/2):i.length,u=o?a<c:r===0,f=u?c:o?i.length-c:c;Am((a%c-(f-1)/2)*Math.min(3.55,11.8/f),u?1.58:-2.12,n,!r)})),qt.forEach(Ll)}Oa.children[0].addEventListener("click",()=>wi(-1));Oa.children[1].addEventListener("click",()=>wi(Bt,Nr));function wm(s,e){for(let t=0;t<34;t++){const i=_n(qi,Tm[t%5],s,e,4,.09,.16,.09,!0);i.userData={x:s,y:e,t:performance.now(),vx:Math.sin(t*12)*5,vy:Math.cos(t*31)*4+4}}}function Il(s,e,t){return qt.filter(i=>i!==t).sort((i,r)=>Math.hypot(i.x-s,i.y-e)-Math.hypot(r.x-s,r.y-e)).find(i=>Math.hypot(i.x-s,i.y-e)<1.42)}function Ba(s){return[(2*s.clientX/innerWidth-1)*Lt.right,(1-2*s.clientY/innerHeight)*Lt.top]}Yn.onpointerdown=s=>{if(!(kn||$t||!s.isPrimary))if(Bn??=new AudioContext,Bn.resume(),Bt<0){const e=zi.getBoundingClientRect(),t=(s.clientX-e.left)/e.width,i=(s.clientY-e.top)/e.height;if(i<.15||i>1||t<.06||t>.94)return;const r=(t>.5?1:0)+(i>.53?2:0);zi.style.transformOrigin=t*100+"% "+i*100+"%",kn=!0,Vn(250,780);const n=performance.now();Gn=a=>{const o=Math.min(1,(a-n)/400)**2;zi.style.transform="scale("+(1+o*1.25)+")",o===1&&wi(r)}}else{const e=Il(...Ba(s));if(!e||e.target)return;$t=e,Yn.setPointerCapture(s.pointerId),Vn(300,460)}};Yn.onpointermove=s=>{$t&&s.isPrimary&&$t.g.position.set(...Ba(s),3)};Yn.onpointercancel=()=>{$t=void 0};Yn.onpointerup=s=>{if(!$t||!s.isPrimary)return;const e=$t;$t=void 0;const t=Il(...Ba(s),e);if(!t||!t.target&&Bt!==1)return;const i=ym(Bt,t.n,e.n);kn=!0;const r=performance.now();if(i===null){e.g.position.set(e.x,e.y,0),Vn(190,54),Gn=a=>{const o=Math.min(1,(a-r)/530);t.g.rotation.z=Math.sin(o*12)*.48*(1-o),o===1&&(kn=!1,Gn=void 0)};return}Vn(180,420+i*44),qt=qt.filter(a=>a!==e),gi.remove(e.g),wm(t.x,t.y),!i&&Bt===1&&qi.children.slice(-10).forEach(a=>{a.scale.setScalar(.23),_n(a,"#233349",0,0,0,1.1),_n(a,"#233349",0,-1.3,0,.37,1.2,.36);for(const o of[-1,1])_n(a,"white",o*.44,.2,.96,.26)}),i||(t.g.children[1].visible=!1,t.g.getObjectByName("shadow").visible=!1),!i&&Bt===3&&(_n(t.g,"#ff7623",0,-1.61,0,.39,.87,.3),_n(t.g,"#ffe850",0,-1.45,.16,.29,.62,.27)),t.n=i,i?Ll(t):Vn(100,38);const n=qt.every(a=>a.target||a===t&&i===0);n&&[392,494,587,784].forEach((a,o)=>Vn(a,a,o*.13)),Gn=a=>{const o=Math.min(1,(a-r)/570);i?t.g.scale.setScalar(1+Math.sin(o*Math.PI)*.32):Bt===3?t.g.position.y=t.y+o*o*12:(t.g.rotation.z=o*2,t.g.scale.setScalar(1-o)),o===1&&(i||(gi.remove(t.g),qt=qt.filter(c=>c!==t)),n?a-r>1100&&wi(Nr===4?-1:Bt,Nr+1):(kn=!1,Gn=void 0))}};wi(-1);Yi.setAnimationLoop(()=>{const s=performance.now();if(Bi){Bi.frame(s);return}for(const e of qt)e===$t||kn||(e.g.position.set(e.x,e.y+.065*Math.sin(s*.003+e.x),0),e.g.scale.setScalar(Math.min(1,(s-Dl)/240)));for(const e of[...qi.children]){const{x:t,y:i,vx:r,vy:n,t:a}=e.userData,o=(s-a)/1e3;e.position.set(t+r*o,i+n*o-10*o*o,4),e.rotation.z=o*9,o>.8&&qi.remove(e)}Yi.render(Hr,Lt),Gn?.(s)});
