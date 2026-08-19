(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(i){if(i.ep)return;i.ep=!0;const a=n(i);fetch(i.href,a)}})();const c=1e-4,L=.48,m=.008,k=.16,b=.18,q=1.35,G=.16,D=.82;class ${#e=new Map;#t=null;#n=null;#s=!1;noteOn(e,n){this.noteOff(e);const s=this.#r();if(!s)return;const{context:i,master:a}=s;i.state==="suspended"&&i.resume();const r=i.currentTime,l=i.createGain();l.gain.setValueAtTime(c,r),l.gain.exponentialRampToValueAtTime(L,r+m),l.gain.exponentialRampToValueAtTime(k,r+b),l.gain.setTargetAtTime(c,r+b,q),l.connect(a);const f=i.createOscillator();f.type="triangle",f.frequency.setValueAtTime(n,r);const M=i.createGain();M.gain.value=.82,f.connect(M).connect(l);const g=i.createOscillator();g.type="sine",g.frequency.setValueAtTime(n*2,r);const P=i.createGain();P.gain.value=.18,g.connect(P).connect(l),f.start(r),g.start(r),this.#e.set(e,{oscillators:[f,g],envelope:l,startedAt:r})}noteOff(e){const n=this.#e.get(e),s=this.#t;if(!n||!s)return;const i=s.currentTime;this.#o(n,i),n.envelope.gain.setTargetAtTime(c,i,G);for(const a of n.oscillators)a.stop(i+D);this.#e.delete(e)}stopAll(){for(const e of[...this.#e.keys()])this.noteOff(e)}setMuted(e){if(this.#s=e,!this.#n||!this.#t)return;const n=this.#t.currentTime;this.#i(this.#n.gain,n,this.#n.gain.value),this.#n.gain.setTargetAtTime(e?c:.72,n,.012)}get muted(){return this.#s}#r(){if(this.#t&&this.#n)return{context:this.#t,master:this.#n};const e=window.AudioContext??window.webkitAudioContext;if(!e)return null;const n=new e({latencyHint:"interactive"}),s=n.createGain();return s.gain.value=this.#s?c:.72,s.connect(n.destination),this.#t=n,this.#n=s,{context:n,master:s}}#o(e,n){const s=Math.max(0,n-e.startedAt);this.#i(e.envelope.gain,n,this.#c(s))}#i(e,n,s){if(typeof e.cancelAndHoldAtTime=="function"){e.cancelAndHoldAtTime(n);return}e.cancelScheduledValues(n),e.setValueAtTime(Math.max(c,s),n)}#c(e){if(e<=m)return this.#a(c,L,e/m);if(e<=b){const n=(e-m)/(b-m);return this.#a(L,k,n)}return c+(k-c)*Math.exp(-(e-b)/q)}#a(e,n,s){return e*Math.pow(n/e,Math.min(1,Math.max(0,s)))}}class F{#e=new Map;#t;constructor(e){this.#t=e}press(e,n){this.#e.has(e)||this.#e.set(e,null),this.move(e,n)}move(e,n){if(!this.#e.has(e))return!1;const s=this.#e.get(e)??null;return s===n?!1:(s&&this.#t.noteStopped(e,s),this.#e.set(e,n),n&&this.#t.noteStarted(e,n),this.#n(),!0)}release(e){if(!this.#e.has(e))return!1;const n=this.#e.get(e)??null;return n&&this.#t.noteStopped(e,n),this.#e.delete(e),this.#n(),!0}cancel(e){return this.release(e)}releaseAll(){if(this.#e.size!==0){for(const[e,n]of this.#e)n&&this.#t.noteStopped(e,n);this.#e.clear(),this.#n()}}hasPointer(e){return this.#e.has(e)}noteForPointer(e){return this.#e.get(e)??null}activeNotes(){return new Set([...this.#e.values()].filter(e=>e!==null))}get pointerCount(){return this.#e.size}#n(){this.#t.stateChanged(this.activeNotes())}}const O=[{id:"C4",frequency:261.6256,kind:"white",label:"ド",ariaLabel:"ド"},{id:"D4",frequency:293.6648,kind:"white",label:"レ",ariaLabel:"レ"},{id:"E4",frequency:329.6276,kind:"white",label:"ミ",ariaLabel:"ミ"},{id:"F4",frequency:349.2282,kind:"white",label:"ファ",ariaLabel:"ファ"},{id:"G4",frequency:391.9954,kind:"white",label:"ソ",ariaLabel:"ソ"},{id:"A4",frequency:440,kind:"white",label:"ラ",ariaLabel:"ラ"},{id:"B4",frequency:493.8833,kind:"white",label:"シ",ariaLabel:"シ"},{id:"C5",frequency:523.2511,kind:"white",label:"ド",ariaLabel:"高いド"}],N=[{id:"C#4",frequency:277.1826,kind:"black",ariaLabel:"ドのシャープ",blackSlot:1},{id:"D#4",frequency:311.127,kind:"black",ariaLabel:"レのシャープ",blackSlot:2},{id:"F#4",frequency:369.9944,kind:"black",ariaLabel:"ファのシャープ",blackSlot:4},{id:"G#4",frequency:415.3047,kind:"black",ariaLabel:"ソのシャープ",blackSlot:5},{id:"A#4",frequency:466.1638,kind:"black",ariaLabel:"ラのシャープ",blackSlot:6}],B=[...O,...N],_=new Map(B.map(t=>[t.id,t]));function K(t){const e=_.get(t);if(!e)throw new Error(`Unknown piano note: ${t}`);return e}function V(t){return _.has(t)}const Y=["C4","C4","G4","G4","A4","A4","G4","F4","F4","E4","E4","D4","D4","C4"];class H{constructor(e=Y){if(this.sequence=e,e.length===0)throw new Error("Practice sequence must contain at least one note")}sequence;#e="free";#t=0;#n=!1;enterFreePlay(){this.#e="free",this.#t=0,this.#n=!1}enterPractice(){this.#e="practice",this.#t=0,this.#n=!1}acceptNote(e){return this.#e!=="practice"||this.#n||e!==this.target?{accepted:!1,completed:this.#n,target:this.target}:(this.#t+=1,this.#n=this.#t>=this.sequence.length,{accepted:!0,completed:this.#n,target:this.target})}get mode(){return this.#e}get target(){return this.#e!=="practice"||this.#n?null:this.sequence[this.#t]??null}get completed(){return this.#n}get step(){return this.#t}}const R=`
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M9 18V5l10-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="16" cy="16" r="3" />
  </svg>`,j=`
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="7" />
    <circle cx="12" cy="12" r="2" />
  </svg>`,W=`
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d="M5 9v6h4l5 4V5L9 9H5Z" />
    <path class="sound-wave" d="M17 8c1.2 1 1.8 2.3 1.8 4S18.2 15 17 16" />
    <path class="sound-wave" d="M19.5 5.5c2 1.8 3 3.9 3 6.5s-1 4.7-3 6.5" />
  </svg>`,I=document.querySelector("#app");if(!I)throw new Error("App root is missing");const z=O.map(t=>`
    <button class="piano-key white-key" type="button" data-note="${t.id}"
      aria-label="${t.ariaLabel}" aria-pressed="false">
      <span class="note-label" aria-hidden="true">${t.label}</span>
    </button>`).join(""),U=N.map(t=>`
    <button class="piano-key black-key" type="button" data-note="${t.id}"
      aria-label="${t.ariaLabel}" aria-pressed="false"
      style="--black-slot: ${t.blackSlot}"></button>`).join("");I.innerHTML=`
  <div class="app-shell">
    <header class="toolbar">
      <h1>こどもピアノ</h1>
      <nav class="mode-switch" aria-label="えんそうモード">
        <button class="mode-button is-selected" id="free-mode" type="button" aria-pressed="true">
          ${R}<span>じゆうに ひく</span>
        </button>
        <button class="mode-button" id="practice-mode" type="button" aria-pressed="false">
          ${j}<span>ひかる おと</span>
        </button>
      </nav>
      <button class="sound-button" id="sound-toggle" type="button" aria-pressed="false" aria-label="おとを消す">
        ${W}<span>おと</span>
      </button>
      <p class="success-message" id="success-message" role="status" aria-live="polite"></p>
    </header>

    <main class="piano-stage">
      <div class="piano" id="piano" aria-label="ピアノのけんばん">
        <div class="white-keys">${z}</div>
        <div class="black-keys" aria-hidden="false">${U}</div>
      </div>
    </main>

    <div class="rotate-message" aria-hidden="true">
      <svg class="rotate-icon" viewBox="0 0 96 96" aria-hidden="true">
        <g class="rotate-device">
          <rect x="33" y="12" width="30" height="48" rx="5" />
          <circle class="rotate-device-marker" cx="48" cy="53" r="1.7" />
        </g>
        <path class="rotate-arrow" d="M17 49C17 72 30 84 49 84C67 84 79 72 79 52" />
        <path class="rotate-arrow-head" d="M70 61L79 52L88 61" />
      </svg>
      <span>よこにしてね</span>
    </div>
  </div>`;function y(t){const e=document.querySelector(t);if(!e)throw new Error(`Required element not found: ${t}`);return e}const u=y("#piano"),S=y("#free-mode"),T=y("#practice-mode"),A=y("#sound-toggle"),h=y("#success-message"),C=[...document.querySelectorAll("[data-note]")],d=new $,w=new H;let v=null;const o=new F({noteStarted(t,e){d.noteOn(t,K(e).frequency);const n=w.acceptNote(e);n.accepted&&E(n.completed)},noteStopped(t){d.noteOff(t)},stateChanged(t){for(const e of C){const n=e.dataset.note,s=n?t.has(n):!1;e.classList.toggle("is-pressed",s),e.setAttribute("aria-pressed",String(s))}}});function x(t){if(!(t instanceof Element))return null;const e=t.closest("[data-note]"),n=e?.dataset.note;return n&&V(n)&&u.contains(e)?n:null}function Q(t,e){return x(document.elementFromPoint(t,e))}function p(){o.releaseAll(),d.stopAll()}u.addEventListener("pointerdown",t=>{const e=x(t.target);if(e){t.preventDefault();try{u.setPointerCapture(t.pointerId)}catch{}o.press(t.pointerId,e)}});u.addEventListener("pointermove",t=>{o.hasPointer(t.pointerId)&&(t.preventDefault(),o.move(t.pointerId,Q(t.clientX,t.clientY)))});u.addEventListener("pointerup",t=>{o.release(t.pointerId)});u.addEventListener("pointercancel",t=>{o.cancel(t.pointerId)});u.addEventListener("lostpointercapture",t=>{o.cancel(t.pointerId)});u.addEventListener("contextmenu",t=>t.preventDefault());for(const[t,e]of C.entries()){const n=-(t+1);e.addEventListener("keydown",s=>{if((s.key===" "||s.key==="Enter")&&!o.hasPointer(n)){const i=x(e);i&&(s.preventDefault(),o.press(n,i))}}),e.addEventListener("keyup",s=>{(s.key===" "||s.key==="Enter")&&o.release(n)}),e.addEventListener("blur",()=>o.release(n))}function X(){const t=w.mode==="free";S.classList.toggle("is-selected",t),S.setAttribute("aria-pressed",String(t)),T.classList.toggle("is-selected",!t),T.setAttribute("aria-pressed",String(!t))}function E(t=!1){const e=w.target;for(const n of C)n.classList.toggle("is-target",n.dataset.note===e);X(),v!==null&&(window.clearTimeout(v),v=null),t?(h.textContent="できた！",h.classList.add("is-visible"),v=window.setTimeout(()=>{h.classList.remove("is-visible"),h.textContent="",v=null},1400)):(h.classList.remove("is-visible"),h.textContent="")}S.addEventListener("click",()=>{p(),w.enterFreePlay(),E()});T.addEventListener("click",()=>{p(),w.enterPractice(),E()});A.addEventListener("click",()=>{d.setMuted(!d.muted),A.classList.toggle("is-muted",d.muted),A.setAttribute("aria-pressed",String(d.muted)),A.setAttribute("aria-label",d.muted?"おとを出す":"おとを消す")});window.addEventListener("blur",p);window.addEventListener("pagehide",p);window.addEventListener("orientationchange",p);document.addEventListener("visibilitychange",()=>{document.visibilityState!=="visible"&&p()});"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js")});E();
