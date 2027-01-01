(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const n of a)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const n={};return a.integrity&&(n.integrity=a.integrity),a.referrerPolicy&&(n.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?n.credentials="include":a.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function i(a){if(a.ep)return;a.ep=!0;const n=t(a);fetch(a.href,n)}})();const k=3,q=[{target:"alpha",sound:"ααα",prompt:"Ποια Φωνούλα κάνει ααα;"},{target:"omega",sound:"οοο",prompt:"Ποια Φωνούλα κάνει οοο;"},{target:"alpha",sound:"ααα",prompt:"Ποια Φωνούλα κάνει ααα;"}];function B(){return{round:0,smudges:k,combo:0,mistakes:0,phase:"choose",selected:null,specialArmed:!1,specialUsed:!1,lastAttackSpecial:!1}}function y(e){return q[e.round]}function M(e){return e>=2}function A(e){return e.phase==="complete"}function O(e,s){const t=y(e);return e.phase!=="choose"||!t?e:s!==t.target?{...e,mistakes:e.mistakes+1}:{...e,phase:"aim",selected:s}}function P(e){if(e.phase!=="aim")return e;const s=e.specialArmed,t=Math.max(0,e.smudges-(s?2:1));return{...e,smudges:t,combo:s?0:e.combo+1,specialArmed:!1,specialUsed:e.specialUsed||s,lastAttackSpecial:s,phase:"attack"}}function T(e){return e.phase!=="attack"?e:{...e,phase:e.smudges===0?"complete":"enemy"}}function U(e){return e.phase!=="enemy"?e:{...e,round:(e.round+1)%q.length,phase:"choose",selected:null,mistakes:0,specialArmed:!1,lastAttackSpecial:!1}}const g=[{id:"alpha",upper:"Α",lower:"α",pair:"Αα",name:"Άλφα",sound:"ααα",spoken:"Άλφα. ααα."},{id:"omega",upper:"Ω",lower:"ω",pair:"Ωω",name:"Ωμέγα",sound:"οοο",spoken:"Ωμέγα. οοο."}];function $(e){const s=g.find(t=>t.id===e);if(!s)throw new Error(`Unknown letter hero: ${e}`);return s}const o=document.querySelector("#app"),H="/games/fonouses-letters/moudzouris.webp",I="/games/fonouses-letters/arena.webp";let r,h=[];function f(){h.forEach(e=>window.clearTimeout(e)),h=[],window.speechSynthesis?.cancel()}function v(e,s){const t=window.setTimeout(()=>{h=h.filter(i=>i!==t),e()},s);h.push(t)}function p(e){const s=window.speechSynthesis;if(s?.cancel(),!s||typeof SpeechSynthesisUtterance>"u")return!1;const t=new SpeechSynthesisUtterance(e);t.lang="el-GR",t.rate=.72,t.pitch=1.05;const i=s.getVoices().find(a=>a.lang.toLowerCase().startsWith("el"));return i&&(t.voice=i),s.speak(t),!0}function b(e){const s=o.querySelector(".feedback");s&&(s.textContent=e)}function u(e){return`<span class="letter-figure ${e.id}" aria-hidden="true">
    <span class="letter-upper">${e.upper}<span class="letter-face"><span class="eye eye-left"></span><span class="eye eye-right"></span><span class="smile"></span></span></span>
    <span class="letter-lower">${e.lower}</span>
    <span class="limb arm-left"></span><span class="limb arm-right"></span>
    <span class="limb leg-left"></span><span class="limb leg-right"></span>
  </span>`}function w(){f(),r=void 0,o.innerHTML=`
    <header class="home-header">
      <h1>Φωνούλες</h1>
      <p>Τα γράμματα είναι οι ήρωες!</p>
    </header>
    <section class="letter-picker" aria-label="Διάλεξε ένα γράμμα">
      <p class="instruction">Πάτησε ένα γράμμα για να ακούσεις τη φωνή του.</p>
      <div class="hero-grid">
        ${g.map(e=>`
          <button class="hero-card ${e.id}" type="button" data-letter="${e.id}" aria-label="${e.name}. Άκου ${e.sound}.">
            ${u(e)}
            <span class="hero-name">${e.name}</span>
            <span class="hero-sound">🔊 ${e.pair} · ${e.sound}</span>
          </button>
        `).join("")}
      </div>
      <button class="start-button" type="button">Μάχη με τον Μουτζούρη</button>
    </section>
    <p class="feedback" role="status" aria-live="polite">Διάλεξε ένα γράμμα.</p>
  `,o.querySelectorAll(".hero-card").forEach(e=>{e.addEventListener("click",()=>{const s=$(e.dataset.letter);f(),o.querySelectorAll(".hero-card").forEach(t=>t.classList.remove("is-speaking")),e.classList.add("is-speaking"),b(`${s.name}: ${s.sound}`),p(s.spoken)||b("Η φωνή δεν είναι διαθέσιμη σε αυτόν τον browser."),v(()=>e.classList.remove("is-speaking"),1800)})}),o.querySelector(".start-button").addEventListener("click",C)}function C(){f(),r=B(),m()}function X(e){const s=y(e);return e.phase==="choose"?s?.prompt??"Πάμε!":e.phase==="aim"&&e.selected?`Σύρε το ${$(e.selected).pair} στην πινακίδα!`:e.phase==="attack"?"Μπράβο! Το γράμμα καθαρίζει τη μουντζούρα!":e.phase==="enemy"?"Ο Μουτζούρης απαντά!":s?.prompt??"Πάμε!"}function m(e=!0){if(f(),!r)return;if(A(r)){E();return}if(!y(r)){E();return}const t=r,i=t.selected?$(t.selected):null,a=X(t),c=`
    <span class="sign-letter" aria-hidden="true">${t.phase==="attack"&&i?i.pair:"?"}</span>
    <span class="smudge ${t.phase==="attack"?"cleared":""}" aria-hidden="true"></span>
  `,d=t.phase==="aim"?`<button class="sign attack-target" type="button" aria-label="Πινακίδα στόχος. Πάτησε για επίθεση.">${c}</button>`:`<div class="sign ${t.phase==="attack"?"hit":""}">${c}</div>`,L=i&&(t.phase==="aim"||t.phase==="attack")?t.phase==="aim"?`<button class="attack-hero" type="button" aria-label="Σύρε ${i.pair} στην πινακίδα">${u(i)}</button>`:`<div class="attack-hero attacking">${u(i)}</div>`:`<div class="hero-pair ${t.phase==="enemy"?"dodging":""}">${g.map(l=>`<div class="player-hero">${u(l)}</div>`).join("")}</div>`,j=t.phase==="choose"?`<section class="answers" aria-label="Διάλεξε το γράμμα">${g.map(l=>`
        <button class="answer-card ${l.id}" type="button" data-letter="${l.id}" aria-label="${l.pair}, ${l.name}">
          ${u(l)}
          <span class="answer-sound">${l.sound}</span>
        </button>
      `).join("")}</section>`:`<div class="action-panel"><strong>${a}</strong><span>${t.phase==="aim"?"Ή πάτησε την πινακίδα.":t.phase==="attack"?"Η φωνή του γράμματος καθαρίζει το σημάδι.":"Ετοιμάσου για το επόμενο γράμμα."}</span></div>`;o.innerHTML=`
    <header class="battle-header">
      <button class="back-button" type="button">← Γράμματα</button>
      <h1>Μάχη των γραμμάτων</h1>
      <div class="smudge-meter" role="img" aria-label="${t.smudges} από ${k} μουντζούρες">
        ${Array.from({length:k},(l,x)=>`<span class="${x<t.smudges?"":"removed"}" aria-hidden="true">●</span>`).join("")}
      </div>
    </header>
    <section class="battle-screen">
      <div class="arena phase-${t.phase}" style="background-image: url('${I}')">
        <div class="prompt-banner">${a}</div>
        <button class="listen-button" type="button" aria-label="Άκου πάλι">🔊 Άκου</button>
        <div class="enemy-zone">
          <img class="enemy-image ${t.phase==="enemy"?"throwing":t.phase==="attack"?"hit":""}" src="${H}" alt="Ο Μουτζούρης" width="768" height="768" draggable="false" />
          ${d}
        </div>
        <div class="player-zone">${L}</div>
        ${t.phase==="attack"?'<div class="attack-trail" aria-hidden="true"></div>':""}
        ${t.phase==="enemy"?'<div class="ink-projectile" aria-hidden="true"></div>':""}
      </div>
      <div class="battle-controls">${j}</div>
    </section>
    <p class="feedback" role="status" aria-live="polite">${a}</p>
  `,o.querySelector(".back-button").addEventListener("click",w),o.querySelector(".listen-button").addEventListener("click",()=>p(a)),o.querySelectorAll(".answer-card").forEach(l=>{l.addEventListener("click",()=>Y(l.dataset.letter))}),t.phase==="aim"&&R(),e&&p(a)}function Y(e){if(!r||r.phase!=="choose")return;const s=y(r);if(!s)return;const t=O(r,e),i=t.phase==="aim";if(r=t,m(!1),i){p(`Σύρε το ${$(e).pair} στην πινακίδα!`);return}const a=`Πάμε πάλι. ${s.sound}.`;b(a),o.querySelector(`.answer-card[data-letter="${e}"]`)?.classList.add("wrong"),o.querySelector(".enemy-image")?.classList.add("giggle"),M(t.mistakes)&&o.querySelector(`.answer-card[data-letter="${s.target}"]`)?.classList.add("hint"),p(a)}function S(){!r||r.phase!=="aim"||(r=P(r),m(!1),p("Μπράβο! Το γράμμα καθαρίζει τη μουντζούρα!"),v(()=>{if(r){if(r=T(r),A(r)){m();return}m(!1),p("Ο Μουτζούρης απαντά!"),v(()=>{r&&(r=U(r),m())},1100)}},900))}function R(){const e=o.querySelector(".attack-hero"),s=o.querySelector(".attack-target");if(!e||!s||!r||r.phase!=="aim")return;let t=0,i=0,a=!1;e.addEventListener("pointerdown",n=>{!r||r.phase!=="aim"||(a=!0,t=n.clientX,i=n.clientY,e.setPointerCapture(n.pointerId),e.classList.add("dragging"),n.preventDefault())}),e.addEventListener("pointermove",n=>{if(!a)return;const c=n.clientX-t,d=n.clientY-i;e.style.transform=`translate(${c}px, ${d}px) scale(1.08)`,n.preventDefault()}),e.addEventListener("pointerup",n=>{if(!a)return;a=!1,e.classList.remove("dragging"),e.style.transform="";const c=s.getBoundingClientRect(),d=42;if(n.clientX>=c.left-d&&n.clientX<=c.right+d&&n.clientY>=c.top-d&&n.clientY<=c.bottom+d){S();return}b("Πιο κοντά! Σύρε το γράμμα επάνω στην πινακίδα."),p("Πιο κοντά! Σύρε το γράμμα επάνω στην πινακίδα.")}),e.addEventListener("pointercancel",()=>{a=!1,e.classList.remove("dragging"),e.style.transform=""}),s.addEventListener("click",S)}function E(){f(),o.innerHTML=`
    <header class="home-header"><h1>Μπράβο!</h1><p>Τα γράμματα νίκησαν!</p></header>
    <section class="completion">
      <div class="completion-heroes">${g.map(u).join("")}</div>
      <h2>Η φωνή καθάρισε τα σημάδια!</h2>
      <p>Άλφα και Ωμέγα έπαιξαν μαζί.</p>
      <div class="completion-actions">
        <button class="start-button again-button" type="button">Ρεβάνς</button>
        <button class="back-button letters-button" type="button">Γράμματα</button>
      </div>
    </section>
    <p class="feedback" role="status" aria-live="polite">Μπράβο! Τα γράμματα νίκησαν!</p>
  `,o.querySelector(".again-button").addEventListener("click",C),o.querySelector(".letters-button").addEventListener("click",w),p("Μπράβο! Τα γράμματα νίκησαν!")}window.addEventListener("pagehide",f,{once:!0});w();
