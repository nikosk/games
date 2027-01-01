(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(s){if(s.ep)return;s.ep=!0;const n=t(s);fetch(s.href,n)}})();const v=3,q=[{target:"alpha",sound:"ααα",prompt:"Ποια Φωνούλα κάνει ααα;"},{target:"omega",sound:"οοο",prompt:"Ποια Φωνούλα κάνει οοο;"},{target:"alpha",sound:"ααα",prompt:"Ποια Φωνούλα κάνει ααα;"}];function U(){return{round:0,smudges:v,combo:0,mistakes:0,phase:"choose",selected:null,specialArmed:!1,specialUsed:!1,lastAttackSpecial:!1}}function y(e){return q[e.round]}function j(e){return e>=2}function P(e){return e.phase==="complete"}function H(e,a){const t=y(e);return e.phase!=="choose"||!t?e:a!==t.target?{...e,mistakes:e.mistakes+1}:{...e,phase:"aim",selected:a}}function X(e){if(e.phase!=="aim")return e;const a=e.specialArmed,t=Math.max(0,e.smudges-(a?2:1));return{...e,smudges:t,combo:a?0:e.combo+1,specialArmed:!1,specialUsed:e.specialUsed||a,lastAttackSpecial:a,phase:"attack"}}function Y(e){return e.phase!=="attack"?e:{...e,phase:e.smudges===0?"complete":"enemy"}}function N(e){return e.phase!=="enemy"?e:{...e,round:(e.round+1)%q.length,phase:"choose",selected:null,mistakes:0,specialArmed:!1,lastAttackSpecial:!1}}const R="Γραμματούλια";function D(e){return e.replace("Ποια Φωνούλα","Ποιο γραμματούλι")}const b=[{id:"alpha",upper:"Α",lower:"α",pair:"Αα",name:"Άλφα",sound:"ααα",spoken:"Άλφα. ααα.",idleImage:"alpha-idle.webp",attackImage:"alpha-attack.webp"},{id:"omega",upper:"Ω",lower:"ω",pair:"Ωω",name:"Ωμέγα",sound:"οοο",spoken:"Ωμέγα. οοο.",idleImage:"omega-idle.webp",attackImage:"omega-attack.webp"}];function $(e){const a=b.find(t=>t.id===e);if(!a)throw new Error(`Unknown letter hero: ${e}`);return a}const o=document.querySelector("#app"),u=e=>`/games/fonouses-letters/nano/${e}`,C=u("background.webp"),z=u("enemy-idle.webp"),F=u("enemy-attack.webp"),E=u("ink.webp"),x=u("spark.webp"),G=u("impact.webp");o.style.setProperty("--nano-background",`url("${C}")`);let r,g=[];function h(){g.forEach(e=>window.clearTimeout(e)),g=[],window.speechSynthesis?.cancel()}function w(e,a){const t=window.setTimeout(()=>{g=g.filter(i=>i!==t),e()},a);g.push(t)}function d(e){const a=window.speechSynthesis;if(a?.cancel(),!a||typeof SpeechSynthesisUtterance>"u")return!1;const t=new SpeechSynthesisUtterance(e);t.lang="el-GR",t.rate=.72,t.pitch=1.05;const i=a.getVoices().find(s=>s.lang.toLowerCase().startsWith("el"));return i&&(t.voice=i),a.speak(t),!0}function k(e){const a=o.querySelector(".feedback");a&&(a.textContent=e)}function m(e,a="idle"){const t=a==="attack"?e.attackImage:e.idleImage;return`<span class="gramatoulion ${e.id}" aria-hidden="true">
    <img class="gramatoulion-sprite" src="${u(t)}" alt="" width="768" height="768" draggable="false" />
    <span class="gramatoulion-pair">${e.pair}</span>
  </span>`}function L(){h(),r=void 0,o.innerHTML=`
    <header class="home-header">
      <h1>${R}</h1>
      <p>Τα γράμματα είναι οι ήρωες!</p>
    </header>
    <section class="letter-picker" aria-label="Διάλεξε ένα γράμμα">
      <p class="instruction">Πάτησε ένα γραμματούλι για να ακούσεις τη φωνή του.</p>
      <div class="hero-grid">
        ${b.map(e=>`
          <button class="hero-card ${e.id}" type="button" data-letter="${e.id}" aria-label="${e.name}. Άκου ${e.sound}.">
            ${m(e)}
            <span class="hero-name">${e.name}</span>
            <span class="hero-sound">🔊 ${e.pair} · ${e.sound}</span>
          </button>
        `).join("")}
      </div>
      <button class="start-button" type="button">Μάχη με τον Μουτζούρη</button>
    </section>
    <p class="feedback" role="status" aria-live="polite">Διάλεξε ένα γράμμα.</p>
  `,o.querySelectorAll(".hero-card").forEach(e=>{e.addEventListener("click",()=>{const a=$(e.dataset.letter);h(),o.querySelectorAll(".hero-card").forEach(t=>t.classList.remove("is-speaking")),e.classList.add("is-speaking"),k(`${a.name}: ${a.sound}`),d(a.spoken)||k("Η φωνή δεν είναι διαθέσιμη σε αυτόν τον browser."),w(()=>e.classList.remove("is-speaking"),1800)})}),o.querySelector(".start-button").addEventListener("click",B)}function B(){h(),r=U(),f()}function V(e){const a=y(e),t=a?D(a.prompt):"Πάμε!";return e.phase==="choose"?t:e.phase==="aim"&&e.selected?`Σύρε το γραμματούλι ${$(e.selected).pair} στην πινακίδα!`:e.phase==="attack"?"Μπράβο! Το γράμμα καθαρίζει τη μουντζούρα!":e.phase==="enemy"?"Ο Μουτζούρης απαντά!":t}function f(e=!0){if(h(),!r)return;if(P(r)){I();return}if(!y(r)){I();return}const t=r,i=t.selected?$(t.selected):null,s=V(t),c=`
    <span class="sign-letter" aria-hidden="true">${t.phase==="attack"&&i?i.pair:"?"}</span>
    <img class="smudge ${t.phase==="attack"?"cleared":""}" src="${E}" alt="" width="512" height="512" draggable="false" />
  `,p=t.phase==="aim"?`<button class="sign attack-target" type="button" aria-label="Πινακίδα στόχος. Πάτησε για επίθεση.">${c}</button>`:`<div class="sign ${t.phase==="attack"?"hit":""}">${c}</div>`,S=i&&(t.phase==="aim"||t.phase==="attack")?t.phase==="aim"?`<button class="attack-hero" type="button" aria-label="Σύρε το γραμματούλι ${i.pair} στην πινακίδα">${m(i)}</button>`:`<div class="attack-hero attacking">${m(i,"attack")}</div>`:`<div class="hero-pair ${t.phase==="enemy"?"dodging":""}">${b.map(l=>`<div class="player-hero">${m(l)}</div>`).join("")}</div>`,M=t.phase==="choose"?`<section class="answers" aria-label="Διάλεξε το γράμμα">${b.map(l=>`
        <button class="answer-card ${l.id}" type="button" data-letter="${l.id}" aria-label="${l.pair}, ${l.name}">
          ${m(l)}
          <span class="answer-sound">${l.sound}</span>
        </button>
      `).join("")}</section>`:`<div class="action-panel"><strong>${s}</strong><span>${t.phase==="aim"?"Ή πάτησε την πινακίδα.":t.phase==="attack"?"Η φωνή του γράμματος καθαρίζει το σημάδι.":"Ετοιμάσου για το επόμενο γράμμα."}</span></div>`,O=t.phase==="enemy"?F:z;o.innerHTML=`
    <header class="battle-header">
      <button class="back-button" type="button">← Γράμματα</button>
      <h1>Μάχη των Γραμματούλιων</h1>
      <div class="smudge-meter" role="img" aria-label="${t.smudges} από ${v} μουντζούρες">
        ${Array.from({length:v},(l,T)=>`<span class="${T<t.smudges?"":"removed"}" aria-hidden="true">●</span>`).join("")}
      </div>
    </header>
    <section class="battle-screen">
      <div class="arena phase-${t.phase}" style="background-image: url('${C}')">
        <div class="prompt-banner">${s}</div>
        <button class="listen-button" type="button" aria-label="Άκου πάλι">🔊 Άκου</button>
        <div class="enemy-zone">
          <img class="enemy-image ${t.phase==="enemy"?"throwing":t.phase==="attack"?"hit":""}" src="${O}" alt="Ο Μουτζούρης" width="768" height="768" draggable="false" />
          ${p}
        </div>
        <div class="player-zone">${S}</div>
        ${t.phase==="attack"?`<img class="effect-sprite impact-effect" src="${G}" alt="" width="512" height="512" draggable="false" /><img class="effect-sprite spark-effect" src="${x}" alt="" width="512" height="512" draggable="false" />`:""}
        ${t.phase==="enemy"?`<img class="effect-sprite ink-effect" src="${E}" alt="" width="512" height="512" draggable="false" />`:""}
      </div>
      <div class="battle-controls">${M}</div>
    </section>
    <p class="feedback" role="status" aria-live="polite">${s}</p>
  `,o.querySelector(".back-button").addEventListener("click",L),o.querySelector(".listen-button").addEventListener("click",()=>d(s)),o.querySelectorAll(".answer-card").forEach(l=>{l.addEventListener("click",()=>K(l.dataset.letter))}),t.phase==="aim"&&W(),e&&d(s)}function K(e){if(!r||r.phase!=="choose")return;const a=y(r);if(!a)return;const t=H(r,e),i=t.phase==="aim";if(r=t,f(!1),i){d(`Σύρε το γραμματούλι ${$(e).pair} στην πινακίδα!`);return}const s=`Πάμε πάλι. ${a.sound}.`;k(s),o.querySelector(`.answer-card[data-letter="${e}"]`)?.classList.add("wrong"),o.querySelector(".enemy-image")?.classList.add("giggle"),j(t.mistakes)&&o.querySelector(`.answer-card[data-letter="${a.target}"]`)?.classList.add("hint"),d(s)}function A(){!r||r.phase!=="aim"||(r=X(r),f(!1),d("Μπράβο! Το γράμμα καθαρίζει τη μουντζούρα!"),w(()=>{if(r){if(r=Y(r),P(r)){f();return}f(!1),d("Ο Μουτζούρης απαντά!"),w(()=>{r&&(r=N(r),f())},1100)}},900))}function W(){const e=o.querySelector(".attack-hero"),a=o.querySelector(".attack-target");if(!e||!a||!r||r.phase!=="aim")return;let t=0,i=0,s=!1;e.addEventListener("pointerdown",n=>{!r||r.phase!=="aim"||(s=!0,t=n.clientX,i=n.clientY,e.setPointerCapture(n.pointerId),e.classList.add("dragging"),n.preventDefault())}),e.addEventListener("pointermove",n=>{if(!s)return;const c=n.clientX-t,p=n.clientY-i;e.style.transform=`translate(${c}px, ${p}px) scale(1.08)`,n.preventDefault()}),e.addEventListener("pointerup",n=>{if(!s)return;s=!1,e.classList.remove("dragging"),e.style.transform="";const c=a.getBoundingClientRect(),p=42;if(n.clientX>=c.left-p&&n.clientX<=c.right+p&&n.clientY>=c.top-p&&n.clientY<=c.bottom+p){A();return}k("Πιο κοντά! Σύρε το γράμμα επάνω στην πινακίδα."),d("Πιο κοντά! Σύρε το γράμμα επάνω στην πινακίδα.")}),e.addEventListener("pointercancel",()=>{s=!1,e.classList.remove("dragging"),e.style.transform=""}),a.addEventListener("click",A)}function I(){h(),o.innerHTML=`
    <header class="home-header"><h1>Μπράβο!</h1><p>Τα Γραμματούλια νίκησαν!</p></header>
    <section class="completion">
      <img class="completion-spark" src="${x}" alt="" width="512" height="512" draggable="false" />
      <div class="completion-heroes">${b.map(e=>m(e)).join("")}</div>
      <h2>Η φωνή καθάρισε τα σημάδια!</h2>
      <p>Τα Γραμματούλια έπαιξαν μαζί.</p>
      <div class="completion-actions">
        <button class="start-button again-button" type="button">Ρεβάνς</button>
        <button class="back-button letters-button" type="button">Γράμματα</button>
      </div>
    </section>
    <p class="feedback" role="status" aria-live="polite">Μπράβο! Τα Γραμματούλια νίκησαν!</p>
  `,o.querySelector(".again-button").addEventListener("click",B),o.querySelector(".letters-button").addEventListener("click",L),d("Μπράβο! Τα Γραμματούλια νίκησαν!")}window.addEventListener("pagehide",h,{once:!0});L();
