(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const o of n.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(s){if(s.ep)return;s.ep=!0;const n=t(s);fetch(s.href,n)}})();const D="/games/fonouses/assets/alpha-B-fQi47m.jpg",O="/games/fonouses/assets/omega-DsruGJMZ.jpg",E="/games/fonouses/assets/moudzouris-CLDeGDSQ.jpg",w=3,g=2,q=[{target:"alpha",sound:"ααα",prompt:"Ποια Φωνούλα κάνει ααα;"},{target:"omega",sound:"οοο",prompt:"Ποια Φωνούλα κάνει οοο;"},{target:"alpha",sound:"ααα",prompt:"Ποια Φωνούλα κάνει ααα;"}];function U(){return{round:0,smudges:w,combo:0,mistakes:0,phase:"choose",selected:null,specialArmed:!1,specialUsed:!1,lastAttackSpecial:!1}}function $(e,a=q){return a[e.round]}function G(e){return e>=2}function B(e){return e.phase==="choose"&&e.combo>=g&&!e.specialUsed}function I(e){return e.phase==="complete"}function R(e,a,t=q){const i=$(e,t);return e.phase!=="choose"||!i?e:a!==i.target?{...e,mistakes:e.mistakes+1}:{...e,phase:"aim",selected:a}}function X(e){return B(e)?{...e,specialArmed:!e.specialArmed}:e}function Y(e){if(e.phase!=="aim")return e;const a=e.specialArmed,t=Math.max(0,e.smudges-(a?2:1));return{...e,smudges:t,combo:a?0:e.combo+1,specialArmed:!1,specialUsed:e.specialUsed||a,lastAttackSpecial:a,phase:"attack"}}function H(e){return e.phase!=="attack"?e:{...e,phase:e.smudges===0?"complete":"enemy"}}function F(e,a=q){return e.phase!=="enemy"?e:{...e,round:(e.round+1)%a.length,phase:"choose",selected:null,mistakes:0,specialArmed:!1,lastAttackSpecial:!1}}const f=[{id:"alpha",pair:"Αα",name:"Η Άλφα",image:D,alt:"Ένα μικρό λευκό κατσικάκι",spoken:"Άλφα. ααα."},{id:"omega",pair:"Ωω",name:"Η Ωμέγα",image:O,alt:"Μια μικρή πράσινη χελώνα",spoken:"Ωμέγα. οοο."}],c=document.querySelector("#app");let r,L,b,h=[],A=0;function y(){L?.classList.remove("is-speaking"),L=void 0,b!==void 0&&window.clearTimeout(b),b=void 0}function N(){A+=1,window.speechSynthesis?.cancel()}function v(){y(),h.forEach(e=>window.clearTimeout(e)),h=[],N()}function M(e,a){const t=window.setTimeout(()=>{h=h.filter(i=>i!==t),e()},a);h.push(t)}function u(e,a){const t=++A,i=window.speechSynthesis;if(i?.cancel(),!i||typeof SpeechSynthesisUtterance>"u")return!1;const s=new SpeechSynthesisUtterance(e);s.lang="el-GR",s.rate=.72,s.pitch=1.05;const n=i.getVoices().find(d=>d.lang.toLowerCase().startsWith("el"));n&&(s.voice=n);const o=()=>{t===A&&a?.()};return s.onend=o,s.onerror=o,i.speak(s),!0}function _(e){return f.find(a=>a.id===e)}function Q(e,a){y(),L=a,a.classList.add("is-speaking");const t=c.querySelector(".feedback");t&&(t.textContent=`${e.name}: ${e.spoken}`),b=window.setTimeout(y,1800),!u(e.spoken,y)&&t&&(t.textContent="Η φωνή δεν είναι διαθέσιμη σε αυτόν τον browser.")}function x(){v(),r=void 0,c.innerHTML=`
    <header>
      <h1>Φωνούλες</h1>
      <p>Διάλεξε ένα γράμμα.</p>
    </header>
    <section class="samples" aria-label="Γράμματα και χαρακτήρες">
      ${f.map(e=>`
        <button class="letter-card" type="button" data-letter="${e.id}" aria-label="${e.name}. Άκου το γράμμα και τη φωνή.">
          <span class="letter-pair" aria-hidden="true">${e.pair}</span>
          <img src="${e.image}" alt="${e.alt}" width="768" height="768" draggable="false" />
          <span class="sound-label" aria-hidden="true"><span class="speaker">🔊</span> Άκου · ${e.pair}</span>
        </button>
      `).join("")}
    </section>
    <button class="battle-start" type="button"><img src="${E}" alt="" width="768" height="768" draggable="false" /> Μάχη με τον Μουτζούρη</button>
    <p class="feedback" role="status" aria-live="polite">Τα γράμματα πρώτα.</p>
  `,c.querySelectorAll(".letter-card").forEach(e=>{e.addEventListener("click",()=>{const a=f.find(t=>t.id===e.dataset.letter);a&&Q(a,e)})}),c.querySelector(".battle-start").addEventListener("click",z)}function z(){v(),r=U(),p()}function P(e){const a=e?22:14,t=e?150:95;return`<div class="particles" aria-hidden="true">${Array.from({length:a},(i,s)=>{const n=s/a*Math.PI*2,o=Math.cos(n)*t,d=Math.sin(n)*t;return`<span style="--x:${o.toFixed(1)}px;--y:${d.toFixed(1)}px;--delay:${s*12}ms"></span>`}).join("")}</div>`}function k(e){return e.phase==="aim"?"Σύρε τη Φωνούλα στην πινακίδα!":e.phase==="attack"?e.lastAttackSpecial?"Φωνο-καταιγίδα!":"Μπράβο!":e.phase==="enemy"?"Ο Μουτζούρης απαντά!":$(e)?.prompt??"Πάμε!"}function p(e=!0){if(v(),!r)return;if(I(r)){T();return}if(!$(r)){T();return}const t=r,i=t.selected?_(t.selected):null,s=t.phase==="choose"?"Η σειρά σου!":t.phase==="aim"?"Σύρε για επίθεση!":t.phase==="attack"?"Φωνο-επίθεση!":"Η σειρά του Μουτζούρη!",n=`
    <span class="sign-letter" aria-hidden="true">${t.phase==="attack"&&i?i.pair:"?"}</span>
    <span class="smudge ${t.phase==="attack"?"cleared":""}" aria-hidden="true"></span>
  `,o=t.phase==="aim"?`<button class="sign attack-target" type="button" aria-label="Πινακίδα στόχος. Πάτησε για επίθεση.">${n}</button>`:`<div class="sign ${t.phase==="attack"?"hit":""}">${n}</div>`,d=i&&(t.phase==="aim"||t.phase==="attack")?t.phase==="aim"?`<button class="attack-creature" type="button" aria-label="Σύρε ${i.pair} στην πινακίδα"><img src="${i.image}" alt="" width="768" height="768" draggable="false" /><span>${i.pair}</span></button>`:`<div class="attack-creature attacking"><img src="${i.image}" alt="" width="768" height="768" draggable="false" /><span>${i.pair}</span></div>`:`<div class="player-pair ${t.phase==="enemy"?"dodging":""}">${f.map(l=>`<div class="player-creature"><img src="${l.image}" alt="${l.pair}" width="768" height="768" draggable="false" /><span aria-hidden="true">${l.pair}</span></div>`).join("")}</div>`,C=B(t)?`<button class="special-button" type="button" aria-pressed="${t.specialArmed}">ϟ Φωνο-καταιγίδα!</button>`:"",m=t.phase==="choose"?`<section class="answers" aria-label="Διάλεξε τη Φωνούλα">${f.map(l=>`
        <button class="answer-card" type="button" data-letter="${l.id}" aria-label="${l.pair}, ${l.name}">
          <img src="${l.image}" alt="" width="768" height="768" draggable="false" />
          <span class="answer-pair" aria-hidden="true">${l.pair}</span>
        </button>
      `).join("")}</section>`:t.phase==="aim"&&i?`<div class="action-instruction"><strong>Σύρε ${i.pair} στην πινακίδα!</strong><span>Ή πάτησε την πινακίδα.</span></div>`:t.phase==="attack"?`<div class="action-instruction"><strong>${t.lastAttackSpecial?"Φωνο-καταιγίδα!":"Μπράβο!"}</strong><span>Η φωνή καθαρίζει τη μουντζούρα!</span></div>`:'<div class="action-instruction"><strong>Ο Μουτζούρης απαντά!</strong><span>Ετοιμάσου για την επόμενη φωνή.</span></div>';c.innerHTML=`
    <header class="battle-header">
      <h1>Ο Μουτζούρης</h1>
      <div class="battle-meters">
        <div class="smudge-meter" role="img" aria-label="${t.smudges} από ${w} μουντζούρες">
          ${Array.from({length:w},(l,S)=>`<span class="${S<t.smudges?"":"removed"}" aria-hidden="true">●</span>`).join("")}
        </div>
        <div class="combo-meter" role="img" aria-label="Φόρτιση ${Math.min(t.combo,g)} από ${g}">
          ${Array.from({length:g},(l,S)=>`<span class="${S<t.combo?"charged":""}" aria-hidden="true">ϟ</span>`).join("")}
        </div>
      </div>
      <button class="back-button" type="button">Γράμματα</button>
    </header>
    <div class="duel-arena phase-${t.phase} ${t.specialArmed?"special-armed":""} ${t.lastAttackSpecial&&t.phase==="attack"?"special-attack":""}">
      <div class="turn-banner">${s}</div>
      <button class="prompt-button arena-prompt" type="button" aria-label="Άκου πάλι"><span aria-hidden="true">🔊</span> Άκου</button>
      ${C}
      <div class="enemy-zone">
        <img class="moudzouris ${t.phase==="enemy"?"throwing":t.phase==="attack"?"hit":""}" src="${E}" alt="Ο Μουτζούρης" width="768" height="768" draggable="false" />
        ${o}
      </div>
      <div class="player-zone">${d}</div>
      ${t.phase==="attack"?`<div class="attack-trail" aria-hidden="true"></div>${P(t.lastAttackSpecial)}`:""}
      ${t.phase==="enemy"?'<div class="ink-projectile" aria-hidden="true"></div>':""}
    </div>
    <div class="player-tools">${m}</div>
    <p class="feedback battle-feedback" role="status" aria-live="polite">${k(t)}</p>
  `,c.querySelector(".back-button").addEventListener("click",x),c.querySelector(".arena-prompt").addEventListener("click",()=>u(k(t))),c.querySelectorAll(".answer-card").forEach(l=>{l.addEventListener("click",()=>J(l.dataset.letter))}),c.querySelector(".special-button")?.addEventListener("click",V),t.phase==="aim"&&K(),e&&u(k(t))}function V(){if(!r)return;const e=X(r);e!==r&&(r=e,p(!1),u(r.specialArmed?"Φωνο-καταιγίδα έτοιμη!":k(r)))}function J(e){if(!r||r.phase!=="choose")return;const a=$(r);if(!a)return;const t=R(r,e),i=t.phase==="aim";if(r=t,p(!1),i){u("Σύρε τη Φωνούλα στην πινακίδα!");return}const s=`Πάμε πάλι. ${a.sound}.`,n=c.querySelector(".feedback");n&&(n.textContent=s),c.querySelector(`.answer-card[data-letter="${e}"]`)?.classList.add("wrong"),c.querySelector(".moudzouris")?.classList.add("giggle"),G(t.mistakes)&&c.querySelector(`.answer-card[data-letter="${a.target}"]`)?.classList.add("hint"),u(s)}function j(){if(!r||r.phase!=="aim")return;r=Y(r);const e=r.lastAttackSpecial;p(!1),u(e?"Φωνο-καταιγίδα!":"Μπράβο!"),M(()=>{if(r){if(r=H(r),I(r)){p();return}p(!1),u("Ο Μουτζούρης απαντά!"),M(()=>{r&&(r=F(r),p())},1100)}},900)}function K(){const e=c.querySelector(".attack-creature"),a=c.querySelector(".attack-target");if(!e||!a||!r||r.phase!=="aim")return;let t=0,i=0,s=!1;e.addEventListener("pointerdown",n=>{!r||r.phase!=="aim"||(s=!0,t=n.clientX,i=n.clientY,e.setPointerCapture(n.pointerId),e.classList.add("dragging"),n.preventDefault())}),e.addEventListener("pointermove",n=>{if(!s)return;const o=n.clientX-t,d=n.clientY-i;e.style.transform=`translate(${o}px, ${d}px) scale(1.08)`,n.preventDefault()}),e.addEventListener("pointerup",n=>{if(!s)return;s=!1,e.classList.remove("dragging"),e.style.transform="";const o=a.getBoundingClientRect(),d=42;if(n.clientX>=o.left-d&&n.clientX<=o.right+d&&n.clientY>=o.top-d&&n.clientY<=o.bottom+d){j();return}const m=c.querySelector(".feedback");m&&(m.textContent="Πιο κοντά! Σύρε επάνω στην πινακίδα."),u("Πιο κοντά! Σύρε επάνω στην πινακίδα.")}),e.addEventListener("pointercancel",()=>{s=!1,e.classList.remove("dragging"),e.style.transform=""}),a.addEventListener("click",j)}function T(){c.innerHTML=`
    <header class="battle-header">
      <h1>Νίκη των Φωνών!</h1>
    </header>
    <section class="completion">
      ${P(!0)}
      <img class="moudzouris" src="${E}" alt="Ο Μουτζούρης χαμογελάει" width="768" height="768" draggable="false" />
      <h2>Μπράβο!</h2>
      <p>Ο Μουτζούρης έμεινε χωρίς μουντζούρες!</p>
      <div class="completion-actions">
        <button class="prompt-button again-button" type="button">Ρεβάνς</button>
        <button class="back-button letters-button" type="button">Γράμματα</button>
      </div>
    </section>
    <p class="feedback" role="status" aria-live="polite">Νίκη των Φωνών!</p>
  `,c.querySelector(".again-button").addEventListener("click",z),c.querySelector(".letters-button").addEventListener("click",x),u("Μπράβο! Νίκη των Φωνών!")}window.addEventListener("pagehide",v,{once:!0});x();
