(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const l of n.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function t(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(s){if(s.ep)return;s.ep=!0;const n=t(s);fetch(s.href,n)}})();const L=3,T=[{target:"alpha",sound:"ααα",prompt:"Ποια Φωνούλα κάνει ααα;"},{target:"omega",sound:"οοο",prompt:"Ποια Φωνούλα κάνει οοο;"},{target:"alpha",sound:"ααα",prompt:"Ποια Φωνούλα κάνει ααα;"}];function F(){return{round:0,smudges:L,combo:0,mistakes:0,phase:"choose",selected:null,specialArmed:!1,specialUsed:!1,lastAttackSpecial:!1}}function v(e){return T[e.round]}function B(e){return e>=2}function H(e){return e.phase==="complete"}function G(e,a){const t=v(e);return e.phase!=="choose"||!t?e:a!==t.target?{...e,mistakes:e.mistakes+1}:{...e,phase:"aim",selected:a}}function V(e){if(e.phase!=="aim")return e;const a=e.specialArmed,t=Math.max(0,e.smudges-(a?2:1));return{...e,smudges:t,combo:a?0:e.combo+1,specialArmed:!1,specialUsed:e.specialUsed||a,lastAttackSpecial:a,phase:"attack"}}function K(e){return e.phase!=="attack"?e:{...e,phase:e.smudges===0?"complete":"enemy"}}function W(e){return e.phase!=="enemy"?e:{...e,round:(e.round+1)%T.length,phase:"choose",selected:null,mistakes:0,specialArmed:!1,lastAttackSpecial:!1}}const _="Γραμματούλια";function J(e){return e.replace("Ποια Φωνούλα","Ποιο γραμματούλι")}const u=[{id:"alpha",upper:"Α",lower:"α",pair:"Αα",name:"Άλφα",sound:"ααα",spoken:"Άλφα. ααα.",idleImage:"alpha-idle.webp",attackImage:"alpha-attack.webp"},{id:"omega",upper:"Ω",lower:"ω",pair:"Ωω",name:"Ωμέγα",sound:"οοο",spoken:"Ωμέγα. οοο.",idleImage:"omega-idle.webp",attackImage:"omega-attack.webp"}];function k(e){const a=u.find(t=>t.id===e);if(!a)throw new Error(`Unknown letter hero: ${e}`);return a}const o=document.querySelector("#app"),f=e=>`/games/fonouses-letters/nano/${e}`,U=f("background.webp"),Q=f("enemy-idle.webp"),Z=f("enemy-attack.webp"),P=f("ink.webp"),X=f("spark.webp"),ee=f("impact.webp");o.style.setProperty("--nano-background",`url("${U}")`);let i,d="alpha",c,p=!0,y=[];function b(){y.forEach(e=>window.clearTimeout(e)),y=[],window.speechSynthesis?.cancel()}function S(e,a){const t=window.setTimeout(()=>{y=y.filter(r=>r!==t),e()},a);y.push(t)}function A(){const e=o.querySelector("[data-music-toggle]");if(!e)return;const a=p?"Σίγαση μουσικής":"Ενεργοποίηση μουσικής";e.textContent=p?"🎵":"🔇",e.setAttribute("aria-label",a),e.setAttribute("title",a),e.setAttribute("aria-pressed",String(p))}function w(){c&&(c.pause(),c.readyState>0&&(c.currentTime=0))}function j(){if(!p)return;c||(c=document.createElement("audio"),c.src="/games/fonouses-letters/audio/battle-tune.wav",c.loop=!0,c.volume=.38,c.preload="auto",c.hidden=!0,c.dataset.battleMusic="",document.body.append(c)),c.play().catch(a=>{a instanceof DOMException&&a.name==="AbortError"||(p=!1,A())})}function te(){p=!p,p?j():c?.pause(),A()}function h(e){const a=window.speechSynthesis;if(a?.cancel(),!a||typeof SpeechSynthesisUtterance>"u")return!1;const t=new SpeechSynthesisUtterance(e);t.lang="el-GR",t.rate=.72,t.pitch=1.05;const r=a.getVoices().find(s=>s.lang.toLowerCase().startsWith("el"));return r&&(t.voice=r),a.speak(t),!0}function E(e){const a=o.querySelector(".feedback");a&&(a.textContent=e,a.classList.add("visible"))}function $(e,a="idle"){const t=a==="attack"?e.attackImage:e.idleImage;return`<span class="gramatoulion ${e.id}" aria-hidden="true">
    <img class="gramatoulion-sprite" src="${f(t)}" alt="" width="768" height="768" draggable="false" />
    <span class="gramatoulion-pair">${e.pair}</span>
  </span>`}function I(){b(),w(),o.classList.remove("battle-active"),i=void 0,o.innerHTML=`
    <header class="home-header">
      <h1>${_}</h1>
      <p>Τα γράμματα είναι οι ήρωες!</p>
    </header>
    <section class="letter-picker" aria-label="Διάλεξε ένα γράμμα">
      <p class="instruction">Πάτησε ένα γραμματούλι για να ακούσεις τη φωνή του.</p>
      <div class="hero-grid">
        ${u.map(e=>`
          <button class="hero-card ${e.id}" type="button" data-letter="${e.id}" aria-label="${e.name}. Άκου ${e.sound}.">
            ${$(e)}
            <span class="hero-name">${e.name}</span>
            <span class="hero-sound">🔊 ${e.pair} · ${e.sound}</span>
          </button>
        `).join("")}
      </div>
      <button class="start-button" type="button">Μάχη με τον Μουτζούρη</button>
    </section>
    <p class="feedback" role="status" aria-live="polite">Διάλεξε ένα γράμμα.</p>
  `,o.querySelectorAll(".hero-card").forEach(e=>{e.addEventListener("click",()=>{const a=k(e.dataset.letter);b(),o.querySelectorAll(".hero-card").forEach(t=>t.classList.remove("is-speaking")),e.classList.add("is-speaking"),E(`${a.name}: ${a.sound}`),h(a.spoken)||E("Η φωνή δεν είναι διαθέσιμη σε αυτόν τον browser."),S(()=>e.classList.remove("is-speaking"),1800)})}),o.querySelector(".start-button").addEventListener("click",D)}function D(){b(),w(),d="alpha",i=F(),m(),j()}function ae(e){const a=v(e),t=a?J(a.prompt):"Πάμε!";return e.phase==="choose"?t:e.phase==="aim"&&e.selected?`Σύρε το γραμματούλι ${k(e.selected).pair} στην πινακίδα!`:e.phase==="attack"?"Μπράβο! Το γράμμα καθαρίζει τη μουντζούρα!":e.phase==="enemy"?"Ο Μουτζούρης απαντά!":t}function m(e=!0){if(b(),!i)return;if(H(i)){O();return}if(!v(i)){O();return}o.classList.add("battle-active");const t=i,r=t.selected?k(t.selected):null,s=k(d),n=ae(t),g=`
    <span class="sign-letter" aria-hidden="true">${t.phase==="attack"&&r?r.pair:"?"}</span>
    <img class="smudge ${t.phase==="attack"?"cleared":""}" src="${P}" alt="" width="512" height="512" draggable="false" />
  `,R=t.phase==="choose"?`<button class="sign attack-target" data-submit-letter type="button" aria-label="Διάλεξε ${s.pair}">${g}</button>`:`<div class="sign ${t.phase==="attack"?"hit":""}">${g}</div>`,M=t.phase==="attack"&&r?`<div class="attack-hero attacking">${$(r,"attack")}</div>`:t.phase==="enemy"?`<div class="hero-pair dodging">${u.map(x=>`<div class="player-hero">${$(x)}</div>`).join("")}</div>`:"",q=t.phase==="choose"?`<section class="letter-selector" aria-label="Διάλεξε το γράμμα. Σύρε αριστερά ή δεξιά">
        <button class="selector-letter ${s.id}" data-selector-letter type="button" aria-label="${s.pair}, ${s.name}. Σύρε για αλλαγή. Πάτησε για να διαλέξεις.">
          <span class="gramatoulion ${s.id}" aria-hidden="true"><img class="gramatoulion-sprite" src="${f(s.idleImage)}" alt="" width="768" height="768" draggable="false" /></span>
          <span class="selector-copy"><strong>${s.pair}</strong><span>${s.sound}</span></span>
        </button>
      </section>`:"",Y=t.phase==="enemy"?Z:Q;o.innerHTML=`
    <section class="battle-screen">
      <div class="arena phase-${t.phase}" style="background-image: url('${U}')">
        <button class="back-button battle-back" type="button" aria-label="Πίσω στα γράμματα">←</button>
        <div class="smudge-meter" role="img" aria-label="${t.smudges} από ${L} μουντζούρες">
          ${Array.from({length:L},(x,z)=>`<span class="${z<t.smudges?"":"removed"}" aria-hidden="true">●</span>`).join("")}
        </div>
        <button class="music-button" data-music-toggle type="button" aria-label="Σίγαση μουσικής">🎵</button>
        ${t.phase==="choose"?`<button class="prompt-banner" data-listen type="button" aria-label="Άκου πάλι">${n}</button>`:""}
        <div class="enemy-zone">
          <img class="enemy-image ${t.phase==="enemy"?"throwing":t.phase==="attack"?"hit":""}" src="${Y}" alt="Ο Μουτζούρης" width="768" height="768" draggable="false" />
          ${R}
        </div>
        ${M?`<div class="player-zone">${M}</div>`:""}
        ${t.phase==="attack"?`<img class="effect-sprite impact-effect" src="${ee}" alt="" width="512" height="512" draggable="false" /><img class="effect-sprite spark-effect" src="${X}" alt="" width="512" height="512" draggable="false" />`:""}
        ${t.phase==="enemy"?`<img class="effect-sprite ink-effect" src="${P}" alt="" width="512" height="512" draggable="false" />`:""}
      </div>
      ${q?`<div class="battle-controls">${q}</div>`:""}
    </section>
    <p class="feedback" role="status" aria-live="polite">${n}</p>
  `,o.querySelector(".battle-back").addEventListener("click",I),o.querySelector("[data-music-toggle]").addEventListener("click",te),A(),t.phase==="choose"&&(o.querySelector("[data-listen]").addEventListener("click",()=>h(n)),o.querySelector("[data-submit-letter]").addEventListener("click",N),se()),e&&h(n)}function C(e){if(!i||i.phase!=="choose")return;const t=(u.findIndex(s=>s.id===d)+e+u.length)%u.length,r=u[t];r&&(d=r.id,m(!1))}function N(){if(!i||i.phase!=="choose")return;const e=v(i);if(!e)return;const a=d,t=G(i,a);if(t.phase==="aim"){i=V(t),m(!1),h("Μπράβο! Το γράμμα καθαρίζει τη μουντζούρα!"),S(()=>{if(i){if(i=K(i),H(i)){m();return}m(!1),h("Ο Μουτζούρης απαντά!"),S(()=>{i&&(i=W(i),d="alpha",m())},1100)}},900);return}i=t,B(t.mistakes)&&(d=e.target),m(!1);const r=`Πάμε πάλι. ${e.sound}.`;E(r),d===a&&o.querySelector(".selector-letter")?.classList.add("wrong"),o.querySelector(".enemy-image")?.classList.add("giggle"),B(t.mistakes)&&o.querySelector(".selector-letter")?.classList.add("hint"),h(r)}function se(){const e=o.querySelector("[data-selector-letter]");if(!e)return;let a=0,t=0,r=!1,s=!1;e.addEventListener("pointerdown",n=>{!i||i.phase!=="choose"||(r=!0,s=!1,a=n.clientX,t=n.clientY,e.setPointerCapture(n.pointerId))}),e.addEventListener("pointermove",n=>{if(!r)return;const l=n.clientX-a,g=n.clientY-t;Math.abs(l)>10&&Math.abs(l)>Math.abs(g)&&(s=!0,e.style.transform=`translateX(${l*.18}px)`,n.preventDefault())}),e.addEventListener("pointerup",n=>{if(!r)return;r=!1,e.style.transform="";const l=n.clientX-a,g=n.clientY-t;s&&Math.abs(l)>45&&Math.abs(l)>Math.abs(g)&&C(l<0?1:-1)}),e.addEventListener("pointercancel",()=>{r=!1,s=!1,e.style.transform=""}),e.addEventListener("keydown",n=>{n.key!=="ArrowLeft"&&n.key!=="ArrowRight"||(n.preventDefault(),C(n.key==="ArrowLeft"?-1:1))}),e.addEventListener("click",n=>{if(s){n.preventDefault();return}N()})}function O(){b(),w(),o.classList.remove("battle-active"),o.innerHTML=`
    <header class="home-header"><h1>Μπράβο!</h1><p>Τα Γραμματούλια νίκησαν!</p></header>
    <section class="completion">
      <img class="completion-spark" src="${X}" alt="" width="512" height="512" draggable="false" />
      <div class="completion-heroes">${u.map(e=>$(e)).join("")}</div>
      <h2>Η φωνή καθάρισε τα σημάδια!</h2>
      <p>Τα Γραμματούλια έπαιξαν μαζί.</p>
      <div class="completion-actions">
        <button class="start-button again-button" type="button">Ρεβάνς</button>
        <button class="back-button letters-button" type="button">Γράμματα</button>
      </div>
    </section>
    <p class="feedback" role="status" aria-live="polite">Μπράβο! Τα Γραμματούλια νίκησαν!</p>
  `,o.querySelector(".again-button").addEventListener("click",D),o.querySelector(".letters-button").addEventListener("click",I),h("Μπράβο! Τα Γραμματούλια νίκησαν!")}window.addEventListener("pagehide",()=>{b(),w(),c?.remove(),c=void 0},{once:!0});I();
