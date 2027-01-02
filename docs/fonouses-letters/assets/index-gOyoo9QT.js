(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const l of n.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function t(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(s){if(s.ep)return;s.ep=!0;const n=t(s);fetch(s.href,n)}})();const S=3,P=[{target:"alpha",sound:"ααα",prompt:"Ποια Φωνούλα κάνει ααα;"},{target:"omega",sound:"οοο",prompt:"Ποια Φωνούλα κάνει οοο;"},{target:"alpha",sound:"ααα",prompt:"Ποια Φωνούλα κάνει ααα;"}];function D(){return{round:0,smudges:S,combo:0,mistakes:0,phase:"choose",selected:null,specialArmed:!1,specialUsed:!1,lastAttackSpecial:!1}}function v(e){return P[e.round]}function N(e){return e>=2}function x(e){return e.phase==="complete"}function R(e,a){const t=v(e);return e.phase!=="choose"||!t?e:a!==t.target?{...e,mistakes:e.mistakes+1}:{...e,phase:"aim",selected:a}}function z(e){if(e.phase!=="aim")return e;const a=e.specialArmed,t=Math.max(0,e.smudges-(a?2:1));return{...e,smudges:t,combo:a?0:e.combo+1,specialArmed:!1,specialUsed:e.specialUsed||a,lastAttackSpecial:a,phase:"attack"}}function F(e){return e.phase!=="attack"?e:{...e,phase:e.smudges===0?"complete":"enemy"}}function G(e){return e.phase!=="enemy"?e:{...e,round:(e.round+1)%P.length,phase:"choose",selected:null,mistakes:0,specialArmed:!1,lastAttackSpecial:!1}}const V="Γραμματούλια";function K(e){return e.replace("Ποια Φωνούλα","Ποιο γραμματούλι")}const k=[{id:"alpha",upper:"Α",lower:"α",pair:"Αα",name:"Άλφα",sound:"ααα",spoken:"Άλφα. ααα.",idleImage:"alpha-idle.webp",attackImage:"alpha-attack.webp"},{id:"omega",upper:"Ω",lower:"ω",pair:"Ωω",name:"Ωμέγα",sound:"οοο",spoken:"Ωμέγα. οοο.",idleImage:"omega-idle.webp",attackImage:"omega-attack.webp"}];function w(e){const a=k.find(t=>t.id===e);if(!a)throw new Error(`Unknown letter hero: ${e}`);return a}const i=document.querySelector("#app"),f=e=>`/games/fonouses-letters/nano/${e}`,O=f("background.webp"),W=f("enemy-idle.webp"),_=f("enemy-attack.webp"),M=f("ink.webp"),T=f("spark.webp"),J=f("impact.webp");i.style.setProperty("--nano-background",`url("${O}")`);let r,c,m=!0,y=[];function b(){y.forEach(e=>window.clearTimeout(e)),y=[],window.speechSynthesis?.cancel()}function E(e,a){const t=window.setTimeout(()=>{y=y.filter(o=>o!==t),e()},a);y.push(t)}function A(){const e=i.querySelector("[data-music-toggle]");if(!e)return;const a=m?"Σίγαση μουσικής":"Ενεργοποίηση μουσικής";e.textContent=m?"🎵":"🔇",e.setAttribute("aria-label",a),e.setAttribute("title",a),e.setAttribute("aria-pressed",String(m))}function L(){c&&(c.pause(),c.readyState>0&&(c.currentTime=0))}function U(){if(!m)return;c||(c=document.createElement("audio"),c.src="/games/fonouses-letters/audio/battle-tune.wav",c.loop=!0,c.volume=.38,c.preload="auto",c.hidden=!0,c.dataset.battleMusic="",document.body.append(c)),c.play().catch(a=>{a instanceof DOMException&&a.name==="AbortError"||(m=!1,A())})}function Q(){m=!m,m?U():c?.pause(),A()}function d(e){const a=window.speechSynthesis;if(a?.cancel(),!a||typeof SpeechSynthesisUtterance>"u")return!1;const t=new SpeechSynthesisUtterance(e);t.lang="el-GR",t.rate=.72,t.pitch=1.05;const o=a.getVoices().find(s=>s.lang.toLowerCase().startsWith("el"));return o&&(t.voice=o),a.speak(t),!0}function $(e){const a=i.querySelector(".feedback");a&&(a.textContent=e)}function g(e,a="idle"){const t=a==="attack"?e.attackImage:e.idleImage;return`<span class="gramatoulion ${e.id}" aria-hidden="true">
    <img class="gramatoulion-sprite" src="${f(t)}" alt="" width="768" height="768" draggable="false" />
    <span class="gramatoulion-pair">${e.pair}</span>
  </span>`}function q(){b(),L(),r=void 0,i.innerHTML=`
    <header class="home-header">
      <h1>${V}</h1>
      <p>Τα γράμματα είναι οι ήρωες!</p>
    </header>
    <section class="letter-picker" aria-label="Διάλεξε ένα γράμμα">
      <p class="instruction">Πάτησε ένα γραμματούλι για να ακούσεις τη φωνή του.</p>
      <div class="hero-grid">
        ${k.map(e=>`
          <button class="hero-card ${e.id}" type="button" data-letter="${e.id}" aria-label="${e.name}. Άκου ${e.sound}.">
            ${g(e)}
            <span class="hero-name">${e.name}</span>
            <span class="hero-sound">🔊 ${e.pair} · ${e.sound}</span>
          </button>
        `).join("")}
      </div>
      <button class="start-button" type="button">Μάχη με τον Μουτζούρη</button>
    </section>
    <p class="feedback" role="status" aria-live="polite">Διάλεξε ένα γράμμα.</p>
  `,i.querySelectorAll(".hero-card").forEach(e=>{e.addEventListener("click",()=>{const a=w(e.dataset.letter);b(),i.querySelectorAll(".hero-card").forEach(t=>t.classList.remove("is-speaking")),e.classList.add("is-speaking"),$(`${a.name}: ${a.sound}`),d(a.spoken)||$("Η φωνή δεν είναι διαθέσιμη σε αυτόν τον browser."),E(()=>e.classList.remove("is-speaking"),1800)})}),i.querySelector(".start-button").addEventListener("click",j)}function j(){b(),L(),r=D(),h(),U()}function Z(e){const a=v(e),t=a?K(a.prompt):"Πάμε!";return e.phase==="choose"?t:e.phase==="aim"&&e.selected?`Σύρε το γραμματούλι ${w(e.selected).pair} στην πινακίδα!`:e.phase==="attack"?"Μπράβο! Το γράμμα καθαρίζει τη μουντζούρα!":e.phase==="enemy"?"Ο Μουτζούρης απαντά!":t}function h(e=!0){if(b(),!r)return;if(x(r)){C();return}if(!v(r)){C();return}const t=r,o=t.selected?w(t.selected):null,s=Z(t),l=`
    <span class="sign-letter" aria-hidden="true">${t.phase==="attack"&&o?o.pair:"?"}</span>
    <img class="smudge ${t.phase==="attack"?"cleared":""}" src="${M}" alt="" width="512" height="512" draggable="false" />
  `,p=t.phase==="aim"?`<button class="sign attack-target" type="button" aria-label="Πινακίδα στόχος. Πάτησε για επίθεση.">${l}</button>`:`<div class="sign ${t.phase==="attack"?"hit":""}">${l}</div>`,I=o&&(t.phase==="aim"||t.phase==="attack")?t.phase==="aim"?`<button class="attack-hero" type="button" aria-label="Σύρε το γραμματούλι ${o.pair} στην πινακίδα">${g(o)}</button>`:`<div class="attack-hero attacking">${g(o,"attack")}</div>`:`<div class="hero-pair ${t.phase==="enemy"?"dodging":""}">${k.map(u=>`<div class="player-hero">${g(u)}</div>`).join("")}</div>`,H=t.phase==="choose"?`<section class="answers" aria-label="Διάλεξε το γράμμα">${k.map(u=>`
        <button class="answer-card ${u.id}" type="button" data-letter="${u.id}" aria-label="${u.pair}, ${u.name}">
          ${g(u)}
          <span class="answer-sound">${u.sound}</span>
        </button>
      `).join("")}</section>`:`<div class="action-panel"><strong>${s}</strong><span>${t.phase==="aim"?"Ή πάτησε την πινακίδα.":t.phase==="attack"?"Η φωνή του γράμματος καθαρίζει το σημάδι.":"Ετοιμάσου για το επόμενο γράμμα."}</span></div>`,X=t.phase==="enemy"?_:W;i.innerHTML=`
    <header class="battle-header">
      <button class="back-button" type="button">← Γράμματα</button>
      <h1>Μάχη των Γραμματούλιων</h1>
      <div class="smudge-meter" role="img" aria-label="${t.smudges} από ${S} μουντζούρες">
        ${Array.from({length:S},(u,Y)=>`<span class="${Y<t.smudges?"":"removed"}" aria-hidden="true">●</span>`).join("")}
      </div>
    </header>
    <section class="battle-screen">
      <div class="arena phase-${t.phase}" style="background-image: url('${O}')">
        <div class="prompt-banner">${s}</div>
        <button class="listen-button" data-listen type="button" aria-label="Άκου πάλι">🔊 Άκου</button>
        <button class="listen-button music-button" data-music-toggle type="button" aria-label="Σίγαση μουσικής">🎵</button>
        <div class="enemy-zone">
          <img class="enemy-image ${t.phase==="enemy"?"throwing":t.phase==="attack"?"hit":""}" src="${X}" alt="Ο Μουτζούρης" width="768" height="768" draggable="false" />
          ${p}
        </div>
        <div class="player-zone">${I}</div>
        ${t.phase==="attack"?`<img class="effect-sprite impact-effect" src="${J}" alt="" width="512" height="512" draggable="false" /><img class="effect-sprite spark-effect" src="${T}" alt="" width="512" height="512" draggable="false" />`:""}
        ${t.phase==="enemy"?`<img class="effect-sprite ink-effect" src="${M}" alt="" width="512" height="512" draggable="false" />`:""}
      </div>
      <div class="battle-controls">${H}</div>
    </section>
    <p class="feedback" role="status" aria-live="polite">${s}</p>
  `,i.querySelector(".back-button").addEventListener("click",q),i.querySelector("[data-listen]").addEventListener("click",()=>d(s)),i.querySelector("[data-music-toggle]").addEventListener("click",Q),A(),i.querySelectorAll(".answer-card").forEach(u=>{u.addEventListener("click",()=>ee(u.dataset.letter))}),t.phase==="aim"&&te(),e&&d(s)}function ee(e){if(!r||r.phase!=="choose")return;const a=v(r);if(!a)return;const t=R(r,e),o=t.phase==="aim";if(r=t,h(!1),o){d(`Σύρε το γραμματούλι ${w(e).pair} στην πινακίδα!`);return}const s=`Πάμε πάλι. ${a.sound}.`;$(s),i.querySelector(`.answer-card[data-letter="${e}"]`)?.classList.add("wrong"),i.querySelector(".enemy-image")?.classList.add("giggle"),N(t.mistakes)&&i.querySelector(`.answer-card[data-letter="${a.target}"]`)?.classList.add("hint"),d(s)}function B(){!r||r.phase!=="aim"||(r=z(r),h(!1),d("Μπράβο! Το γράμμα καθαρίζει τη μουντζούρα!"),E(()=>{if(r){if(r=F(r),x(r)){h();return}h(!1),d("Ο Μουτζούρης απαντά!"),E(()=>{r&&(r=G(r),h())},1100)}},900))}function te(){const e=i.querySelector(".attack-hero"),a=i.querySelector(".attack-target");if(!e||!a||!r||r.phase!=="aim")return;let t=0,o=0,s=!1;e.addEventListener("pointerdown",n=>{!r||r.phase!=="aim"||(s=!0,t=n.clientX,o=n.clientY,e.setPointerCapture(n.pointerId),e.classList.add("dragging"),n.preventDefault())}),e.addEventListener("pointermove",n=>{if(!s)return;const l=n.clientX-t,p=n.clientY-o;e.style.transform=`translate(${l}px, ${p}px) scale(1.08)`,n.preventDefault()}),e.addEventListener("pointerup",n=>{if(!s)return;s=!1,e.classList.remove("dragging"),e.style.transform="";const l=a.getBoundingClientRect(),p=42;if(n.clientX>=l.left-p&&n.clientX<=l.right+p&&n.clientY>=l.top-p&&n.clientY<=l.bottom+p){B();return}$("Πιο κοντά! Σύρε το γράμμα επάνω στην πινακίδα."),d("Πιο κοντά! Σύρε το γράμμα επάνω στην πινακίδα.")}),e.addEventListener("pointercancel",()=>{s=!1,e.classList.remove("dragging"),e.style.transform=""}),a.addEventListener("click",B)}function C(){b(),L(),i.innerHTML=`
    <header class="home-header"><h1>Μπράβο!</h1><p>Τα Γραμματούλια νίκησαν!</p></header>
    <section class="completion">
      <img class="completion-spark" src="${T}" alt="" width="512" height="512" draggable="false" />
      <div class="completion-heroes">${k.map(e=>g(e)).join("")}</div>
      <h2>Η φωνή καθάρισε τα σημάδια!</h2>
      <p>Τα Γραμματούλια έπαιξαν μαζί.</p>
      <div class="completion-actions">
        <button class="start-button again-button" type="button">Ρεβάνς</button>
        <button class="back-button letters-button" type="button">Γράμματα</button>
      </div>
    </section>
    <p class="feedback" role="status" aria-live="polite">Μπράβο! Τα Γραμματούλια νίκησαν!</p>
  `,i.querySelector(".again-button").addEventListener("click",j),i.querySelector(".letters-button").addEventListener("click",q),d("Μπράβο! Τα Γραμματούλια νίκησαν!")}window.addEventListener("pagehide",()=>{b(),L(),c?.remove(),c=void 0},{once:!0});q();
