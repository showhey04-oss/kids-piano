(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=n(a);fetch(a.href,r)}})();const D=[{id:"piano",label:"ピアノ",synthesis:"shared-envelope",partials:[{ratio:1,gain:.82,type:"triangle"},{ratio:2,gain:.18,type:"sine"}],envelope:{attackGain:.48,attackSeconds:.008,earlyDecayGain:.16,earlyDecaySeconds:.18,heldDecayTimeConstant:1.35,releaseTimeConstant:.16,voiceStopSeconds:.82}},{id:"xylophone",label:"もっきん",synthesis:"shared-envelope",partials:[{ratio:1,gain:.76,type:"sine"},{ratio:3.93,gain:.14,type:"sine"},{ratio:9.2,gain:.025,type:"sine"}],envelope:{attackGain:.45,attackSeconds:.004,earlyDecayGain:.13,earlyDecaySeconds:.1,heldDecayTimeConstant:.38,releaseTimeConstant:.07,voiceStopSeconds:.38}},{id:"glockenspiel",label:"てっきん",synthesis:"shared-envelope",partials:[{ratio:1,gain:.54,type:"sine"},{ratio:2.76,gain:.2,type:"sine"},{ratio:5.4,gain:.065,type:"sine"},{ratio:8.93,gain:.018,type:"sine"}],envelope:{attackGain:.36,attackSeconds:.004,earlyDecayGain:.2,earlyDecaySeconds:.32,heldDecayTimeConstant:2.1,releaseTimeConstant:.24,voiceStopSeconds:1.25}},{id:"harp",label:"ハープ",synthesis:"plucked-string",partials:[{ratio:1,gain:.54,type:"triangle",decayTimeConstant:.72},{ratio:2.01,gain:.15,type:"sine",decayTimeConstant:.38},{ratio:3.02,gain:.06,type:"sine",decayTimeConstant:.22},{ratio:4.07,gain:.02,type:"sine",decayTimeConstant:.13}],envelope:{attackGain:1,attackSeconds:.003,earlyDecayGain:1,earlyDecaySeconds:.012,heldDecayTimeConstant:.72,releaseTimeConstant:.13,voiceStopSeconds:.78},excitation:{durationSeconds:.032,gain:.045,attackSeconds:.002,decayTimeConstant:.012,frequencyRatio:2.25,filterQ:.8}}],J=new Map(D.map(t=>[t.id,t]));function O(t){const e=J.get(t);if(!e)throw new Error(`Unknown timbre: ${t}`);return e}const d=1e-4;class ee{#e=new Map;#t=null;#n=null;#a=null;#s=!1;#i="piano";noteOn(e,n){this.noteOff(e);const i=this.#c();if(!i)return;const{context:a,master:r}=i,s=O(this.#i);a.state==="suspended"&&a.resume();const o=a.currentTime,u=a.createGain();s.synthesis==="plucked-string"?u.gain.setValueAtTime(1,o):this.#d(u.gain,s.envelope,o),u.connect(r);const b=s.partials.map(E=>{const M=a.createOscillator();M.type=E.type,M.frequency.setValueAtTime(n*E.ratio,o);const C=a.createGain();return s.synthesis==="plucked-string"?(C.gain.setValueAtTime(d,o),C.gain.exponentialRampToValueAtTime(E.gain,o+s.envelope.attackSeconds),C.gain.setTargetAtTime(d,o+s.envelope.earlyDecaySeconds,E.decayTimeConstant??s.envelope.heldDecayTimeConstant)):C.gain.value=E.gain,M.connect(C).connect(u),M.start(o),M});s.synthesis==="plucked-string"&&this.#u(a,u,n,o,s),this.#e.set(e,{oscillators:b,envelope:u,envelopeShape:s.envelope,usesNaturalPartialDecay:s.synthesis==="plucked-string",startedAt:o})}noteOff(e){const n=this.#e.get(e),i=this.#t;if(!n||!i)return;const a=i.currentTime;this.#l(n,a),n.envelope.gain.setTargetAtTime(d,a,n.envelopeShape.releaseTimeConstant);for(const r of n.oscillators)r.stop(a+n.envelopeShape.voiceStopSeconds);this.#e.delete(e)}stopAll(){for(const e of[...this.#e.keys()])this.noteOff(e)}setMuted(e){if(this.#s=e,!this.#n||!this.#t)return;const n=this.#t.currentTime;this.#r(this.#n.gain,n,this.#n.gain.value),this.#n.gain.setTargetAtTime(e?d:.72,n,.012)}get muted(){return this.#s}setTimbre(e){this.#i!==e&&(O(e),this.stopAll(),this.#i=e)}get timbre(){return this.#i}#c(){if(this.#t&&this.#n)return{context:this.#t,master:this.#n};const e=window.AudioContext??window.webkitAudioContext;if(!e)return null;const n=new e({latencyHint:"interactive"}),i=n.createGain();return i.gain.value=this.#s?d:.72,i.connect(n.destination),this.#t=n,this.#n=i,{context:n,master:i}}#l(e,n){const i=Math.max(0,n-e.startedAt);this.#r(e.envelope.gain,n,e.usesNaturalPartialDecay?1:this.#p(i,e.envelopeShape))}#d(e,n,i){e.setValueAtTime(d,i),e.exponentialRampToValueAtTime(n.attackGain,i+n.attackSeconds),e.exponentialRampToValueAtTime(n.earlyDecayGain,i+n.earlyDecaySeconds),e.setTargetAtTime(d,i+n.earlyDecaySeconds,n.heldDecayTimeConstant)}#u(e,n,i,a,r){const s=r.excitation;if(!s)return;const o=e.createBufferSource();o.buffer=this.#h(e,s.durationSeconds);const u=e.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(Math.min(e.sampleRate*.42,i*s.frequencyRatio),a),u.Q.value=s.filterQ;const b=e.createGain();b.gain.setValueAtTime(d,a),b.gain.exponentialRampToValueAtTime(s.gain,a+s.attackSeconds),b.gain.setTargetAtTime(d,a+s.attackSeconds,s.decayTimeConstant),o.connect(u).connect(b).connect(n),o.start(a),o.stop(a+s.durationSeconds)}#h(e,n){if(this.#a)return this.#a;const i=Math.max(1,Math.round(e.sampleRate*n)),a=e.createBuffer(1,i,e.sampleRate),r=a.getChannelData(0);let s=324508639;for(let o=0;o<r.length;o+=1)s=Math.imul(s,1664525)+1013904223>>>0,r[o]=(s/2147483648-1)*(1-o/r.length);return this.#a=a,a}#r(e,n,i){if(typeof e.cancelAndHoldAtTime=="function"){e.cancelAndHoldAtTime(n);return}e.cancelScheduledValues(n),e.setValueAtTime(Math.max(d,i),n)}#p(e,n){if(e<=n.attackSeconds)return this.#o(d,n.attackGain,e/n.attackSeconds);if(e<=n.earlyDecaySeconds){const i=(e-n.attackSeconds)/(n.earlyDecaySeconds-n.attackSeconds);return this.#o(n.attackGain,n.earlyDecayGain,i)}return d+(n.earlyDecayGain-d)*Math.exp(-(e-n.earlyDecaySeconds)/n.heldDecayTimeConstant)}#o(e,n,i){return e*Math.pow(n/e,Math.min(1,Math.max(0,i)))}}function c(t,e=""){return`<svg class="ui-icon ${e}" aria-hidden="true" focusable="false" viewBox="0 0 48 48">${t}</svg>`}const te=c(`
  <rect x="7" y="12" width="34" height="25" rx="5" />
  <path d="M7 25h34M17 25v12M25 25v12M33 25v12" />
  <path class="icon-fill" d="M14 12h6v13h-6zM29 12h6v13h-6z" />
`),V={free:c(`
    <path d="M15 34V12c5 0 8 3 8 8M36 28V7c5 0 8 3 8 8" />
    <ellipse fill="currentColor" stroke="none" cx="10.5" cy="35" rx="5.5" ry="3.75" />
    <ellipse fill="currentColor" stroke="none" cx="31.5" cy="29" rx="5.5" ry="3.75" />
  `),guide:c(`
    <path d="M4 17h40M4 26h40M4 35h40" />
    <path d="M15 34V12c5 0 8 3 8 8M36 28V7c5 0 8 3 8 8" />
    <ellipse fill="currentColor" stroke="none" cx="10.5" cy="35" rx="5.5" ry="3.75" />
    <ellipse fill="currentColor" stroke="none" cx="31.5" cy="29" rx="5.5" ry="3.75" />
  `)},ne=c(`
  <path class="icon-fill" d="M7 19h8l10-8v26l-10-8H7Z" />
  <path class="sound-wave" d="M30 18c2 1.6 3 3.6 3 6s-1 4.4-3 6M35 13c3.6 3 5.5 6.7 5.5 11S38.6 32 35 35" />
  <path class="mute-mark" d="m31 18 11 12M42 18 31 30" />
`),R=c('<path d="m12 18 12 12 12-12" />',"chevron-icon"),q={piano:c(`
    <path fill="currentColor" stroke="none" d="M10 8h5v19h-5zM17.6 8h5v19h-5zM32.8 8h5v19h-5z" />
    <rect x="5" y="8" width="38" height="32" rx="2.5" />
    <path d="M12.5 27v13M20.1 27v13M27.8 8v32M35.4 27v13" />
  `),xylophone:c(`
    <path d="M7 9 38 13" />
    <circle fill="currentColor" stroke="none" cx="42" cy="13.5" r="3.5" />
    <rect x="5" y="16" width="8" height="28" rx="3" />
    <rect x="15" y="18" width="8" height="25" rx="3" />
    <rect x="25" y="20" width="8" height="22" rx="3" />
    <rect x="35" y="22" width="8" height="19" rx="3" />
  `),glockenspiel:c(`
    <rect fill="currentColor" stroke="none" x="6" y="16" width="7" height="28" rx="1.5" />
    <rect fill="currentColor" stroke="none" x="16" y="18" width="7" height="25" rx="1.5" />
    <rect fill="currentColor" stroke="none" x="26" y="20" width="7" height="22" rx="1.5" />
    <rect fill="currentColor" stroke="none" x="36" y="22" width="7" height="19" rx="1.5" />
    <path d="M7 9 38 13" />
    <circle fill="currentColor" stroke="none" cx="42" cy="13.5" r="3.5" />
  `),harp:c(`
    <path d="M25 43h18M39 43V15C32 7 22 4 8 5" />
    <path fill="currentColor" stroke="none" d="m6.5 6.4 3-2 24 37.8-4 2Z" />
    <path d="M15 7v10M21 8.5V27M27 11v25.5" />
  `)},$={twinkle:c(`
    <path d="m24 6 5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5L24 34.7l-11.2 5.9 2.1-12.5-9.1-8.9 12.6-1.8L24 6Z" />
  `),mary:c(`
    <path d="M31 17c-2-5-8-7-12-3-5-2-10 2-8 7-5 2-6 8-2 11 1 5 5 7 10 7h11" />
    <path fill="currentColor" fill-rule="evenodd" stroke="none" d="M29 20c6-4 14 0 14 6 0 6-5 10-11 8l-6-4 3-10Zm8 5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0Z" />
    <path fill="currentColor" stroke="none" d="M31 21c-4 0-7-2-7-6 5-1 9 1 11 4l-4 2Z" />
    <path d="M15 38v6M27 38v6M12 44h6M24 44h6" />
  `),frog:c(`
    <circle cx="15" cy="13" r="6" />
    <circle cx="33" cy="13" r="6" />
    <circle class="icon-fill" cx="15" cy="13" r="2" />
    <circle class="icon-fill" cx="33" cy="13" r="2" />
    <path d="M9 20c-2 2-3 5-3 8v4c0 7 8 12 18 12s18-5 18-12v-4c0-3-1-6-3-8" />
    <path d="M14 30c5 2 15 2 20 0-1 6-5 9-10 9s-9-3-10-9ZM21 25h.1M27 25h.1" />
  `),koinobori:c(`
    <circle class="icon-fill" cx="8" cy="5.5" r="2.5" />
    <path d="M8 8v36M9 9h31l-6 7 6 7H9ZM9 27h26l-5 6.5 5 6.5H9Z" />
    <circle class="icon-fill" cx="16" cy="16" r="1.75" />
    <circle class="icon-fill" cx="15" cy="33.5" r="1.5" />
    <path d="M21 10c2 3.5 2 8.5 0 12M19 28c1.8 3 1.8 7 0 10.5" />
  `),snail:c(`
    <circle cx="20" cy="26" r="13" />
    <path d="M20 32c-5 0-8-6-5-10 3-5 11-3 11 3 0 4-4 7-8 6" />
    <path d="M6 39h30c5 0 8-3 8-7s-3-7-7-7h-4M37 25l-1.5-8M42 27l2-7" />
    <circle class="icon-fill" cx="35.5" cy="16.5" r="2" />
    <circle class="icon-fill" cx="44" cy="20" r="2" />
  `),bee:c(`
    <path d="M19 22c-5-7-3-14 3-14s9 7 7 14M30 22c0-7 5-12 10-10 6 2 5 9-1 12" />
    <path d="M16 22h15c7 0 12 3 12 8s-5 8-12 8H16c-5 0-9-3-9-8s4-8 9-8Z" />
    <circle class="icon-fill" cx="12" cy="28.5" r="1.6" />
    <path d="M18 22c-2 5-2 11 0 16M27 22c-1.7 5-1.7 11 0 16M35 23c-1.2 4-1.2 10 0 14M42.5 27.5 46 30l-3.5 2.5" />
  `)};class ie{#e=new Map;#t;constructor(e){this.#t=e}press(e,n){this.#e.has(e)||this.#e.set(e,null),this.move(e,n)}move(e,n){if(!this.#e.has(e))return!1;const i=this.#e.get(e)??null;return i===n?!1:(i&&this.#t.noteStopped(e,i),this.#e.set(e,n),n&&this.#t.noteStarted(e,n),this.#n(),!0)}release(e){if(!this.#e.has(e))return!1;const n=this.#e.get(e)??null;return n&&this.#t.noteStopped(e,n),this.#e.delete(e),this.#n(),!0}cancel(e){return this.release(e)}releaseAll(){if(this.#e.size!==0){for(const[e,n]of this.#e)n&&this.#t.noteStopped(e,n);this.#e.clear(),this.#n()}}hasPointer(e){return this.#e.has(e)}noteForPointer(e){return this.#e.get(e)??null}activeNotes(){return new Set([...this.#e.values()].filter(e=>e!==null))}get pointerCount(){return this.#e.size}#n(){this.#t.stateChanged(this.activeNotes())}}const P=[{id:"twinkle",title:"きらきらぼし",displayTitle:"きらきらぼし",sequence:["C4","C4","G4","G4","A4","A4","G4","F4","F4","E4","E4","D4","D4","C4"]},{id:"mary",title:"メリーさんのひつじ",displayTitle:"メリーさんのひつじ",sequence:["E4","D4","C4","D4","E4","E4","E4","D4","D4","D4","E4","G4","G4","E4","D4","C4","D4","E4","E4","E4","E4","D4","D4","E4","D4","C4"]},{id:"frog",title:"かえるのうた",displayTitle:"かえるのうた",sequence:["C4","D4","E4","F4","E4","D4","C4","E4","F4","G4","A4","G4","F4","E4","C4","C4","C4","C4","C4","C4","D4","D4","E4","E4","F4","F4","E4","D4","C4"]},{id:"koinobori",title:"こいのぼり",displayTitle:"こいのぼり",sequence:["E4","D4","C4","D4","E4","A4","G4","E4","E4","E4","D4","C4","D4","C4","D4","E4","G4","A4","A4","G4","E4","G4","G4","E4","D4","C4"]},{id:"snail",title:"でんでんむし",displayTitle:"でんでんむし",sequence:["G4","G4","G4","E4","C4","C4","C4","D4","E4","E4","D4","C4","D4","E4","G4","G4","A4","G4","G4","G4","E4","D4","D4","C4","D4","E4","G4","C5","C5","G4","E4","A4","A4","E4","C4","E4","E4","D4","C4"]},{id:"bee",title:"ぶんぶんぶん",displayTitle:"ぶんぶんぶん",sequence:["G4","E4","E4","F4","D4","D4","C4","D4","E4","F4","G4","G4","G4","G4","E4","E4","F4","D4","D4","C4","E4","G4","G4","E4"]}],ae=new Map(P.map(t=>[t.id,t]));function se(t){const e=ae.get(t);if(!e)throw new Error(`Unknown melody: ${t}`);return e}const I=se("twinkle"),H=[{id:"C4",frequency:261.6256,kind:"white",label:"ド",ariaLabel:"ド"},{id:"D4",frequency:293.6648,kind:"white",label:"レ",ariaLabel:"レ"},{id:"E4",frequency:329.6276,kind:"white",label:"ミ",ariaLabel:"ミ"},{id:"F4",frequency:349.2282,kind:"white",label:"ファ",ariaLabel:"ファ"},{id:"G4",frequency:391.9954,kind:"white",label:"ソ",ariaLabel:"ソ"},{id:"A4",frequency:440,kind:"white",label:"ラ",ariaLabel:"ラ"},{id:"B4",frequency:493.8833,kind:"white",label:"シ",ariaLabel:"シ"},{id:"C5",frequency:523.2511,kind:"white",label:"ド",ariaLabel:"高いド"}],Z=[{id:"C#4",frequency:277.1826,kind:"black",ariaLabel:"ドのシャープ",blackSlot:1},{id:"D#4",frequency:311.127,kind:"black",ariaLabel:"レのシャープ",blackSlot:2},{id:"F#4",frequency:369.9944,kind:"black",ariaLabel:"ファのシャープ",blackSlot:4},{id:"G#4",frequency:415.3047,kind:"black",ariaLabel:"ソのシャープ",blackSlot:5},{id:"A#4",frequency:466.1638,kind:"black",ariaLabel:"ラのシャープ",blackSlot:6}],re=[...H,...Z],K=new Map(re.map(t=>[t.id,t]));function oe(t){const e=K.get(t);if(!e)throw new Error(`Unknown piano note: ${t}`);return e}function ce(t){return K.has(t)}const le=I.sequence;class z{constructor(e=le){if(this.sequence=e,e.length===0)throw new Error("Practice sequence must contain at least one note")}sequence;#e="free";#t=0;#n=!1;enterFreePlay(){this.#e="free",this.#t=0,this.#n=!1}enterPractice(){this.#e="practice",this.#t=0,this.#n=!1}acceptNote(e){return this.#e!=="practice"||this.#n||e!==this.target?{accepted:!1,completed:this.#n,target:this.target}:(this.#t+=1,this.#n=this.#t>=this.sequence.length,{accepted:!0,completed:this.#n,target:this.target})}get mode(){return this.#e}get target(){return this.#e!=="practice"||this.#n?null:this.sequence[this.#t]??null}get completed(){return this.#n}get step(){return this.#t}}const _=document.querySelector("#app");if(!_)throw new Error("App root is missing");const de=H.map(t=>`
    <button class="piano-key white-key" type="button" data-note="${t.id}"
      aria-label="${t.ariaLabel}" aria-pressed="false">
      <span class="note-label" aria-hidden="true">${t.label}</span>
    </button>`).join(""),ue=Z.map(t=>`
    <button class="piano-key black-key" type="button" data-note="${t.id}"
      aria-label="${t.ariaLabel}" aria-pressed="false"
      style="--black-slot: ${t.blackSlot}"></button>`).join(""),he=D.map(t=>`
    <button class="choice-button timbre-choice" type="button" data-timbre="${t.id}"
      aria-pressed="${t.id==="piano"}">
      <span class="choice-icon">${q[t.id]}</span>
      <span>${t.label}</span>
    </button>`).join(""),pe=P.map(t=>`
    <button class="choice-button melody-choice" type="button" data-melody="${t.id}"
      aria-label="${t.title}" aria-pressed="${t.id===I.id}">
      <span class="choice-icon">${$[t.id]}</span>
      <span>${t.displayTitle}</span>
    </button>`).join("");_.innerHTML=`
  <div class="app-shell">
    <header class="toolbar">
      <div class="brand-panel">
        <span class="brand-mark">${te}</span>
        <h1>こどもピアノ</h1>
      </div>

      <nav class="mode-switch" aria-label="えんそうモード">
        <button class="mode-button is-selected" id="free-mode" type="button" aria-pressed="true">
          ${V.free}<span>じゆう</span>
        </button>
        <button class="mode-button" id="practice-mode" type="button" aria-pressed="false">
          ${V.guide}<span>がいど</span>
        </button>
      </nav>

      <div class="toolbar-actions">
        <div class="selection-root song-selection" data-selection-root>
          <button class="selector-trigger song-trigger" id="song-trigger" type="button"
            aria-haspopup="true" aria-expanded="false" aria-controls="song-panel" hidden>
            <span class="trigger-icon" id="song-trigger-icon">${$.twinkle}</span>
            <span id="song-trigger-label">きらきらぼし</span>${R}
          </button>
          <div class="selection-panel song-panel" id="song-panel" aria-label="きょくをえらぶ" hidden>
            ${pe}
          </div>
        </div>
        <div class="selection-root instrument-selection" data-selection-root>
          <button class="selector-trigger instrument-trigger" id="instrument-trigger" type="button"
            aria-haspopup="true" aria-expanded="false" aria-controls="instrument-panel">
            <span class="trigger-icon" id="instrument-trigger-icon">${q.piano}</span>
            <span id="instrument-trigger-label">ピアノ</span>${R}
          </button>
          <div class="selection-panel instrument-panel" id="instrument-panel" aria-label="おとをえらぶ" hidden>
            ${he}
          </div>
        </div>
        <button class="sound-button" id="sound-toggle" type="button" aria-pressed="false" aria-label="おとを消す">
          ${ne}<span class="sound-label">おと</span>
        </button>
      </div>
      <p class="success-message" id="success-message" role="status" aria-live="polite"></p>
    </header>

    <div class="selection-backdrop" id="selection-backdrop" aria-hidden="true" hidden></div>

    <main class="piano-stage">
      <div class="piano" id="piano" aria-label="ピアノのけんばん">
        <div class="white-keys">${de}</div>
        <div class="black-keys" aria-hidden="false">${ue}</div>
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
  </div>`;function l(t){const e=document.querySelector(t);if(!e)throw new Error(`Required element not found: ${t}`);return e}const g=l("#piano"),L=l("#free-mode"),G=l("#practice-mode"),x=l("#sound-toggle"),A=l("#instrument-trigger"),j=l("#instrument-panel"),fe=l("#instrument-trigger-icon"),ge=l("#instrument-trigger-label"),w=l("#song-trigger"),U=l("#song-panel"),ye=l("#song-trigger-icon"),me=l("#song-trigger-label"),v=l("#success-message"),F=l("#selection-backdrop"),B=[...document.querySelectorAll("[data-note]")],Y=[...document.querySelectorAll("[data-timbre]")],Q=[...document.querySelectorAll("[data-melody]")],h=new ee;let k=I,m=new z(k.sequence),S=null;const p=new ie({noteStarted(t,e){h.noteOn(t,oe(e).frequency);const n=m.acceptNote(e);n.accepted&&T(n.completed)},noteStopped(t){h.noteOff(t)},stateChanged(t){for(const e of B){const n=e.dataset.note,i=n?t.has(n):!1;e.classList.toggle("is-pressed",i),e.setAttribute("aria-pressed",String(i))}}});function N(t){if(!(t instanceof Element))return null;const e=t.closest("[data-note]"),n=e?.dataset.note;return n&&ce(n)&&g.contains(e)?n:null}function be(t,e){return N(document.elementFromPoint(t,e))}function f(){p.releaseAll(),h.stopAll()}function y(){j.hidden=!0,U.hidden=!0,F.hidden=!0,A.setAttribute("aria-expanded","false"),w.setAttribute("aria-expanded","false")}function W(t){f();const e=t==="instrument"?j:U,n=t==="instrument"?A:w,i=e.hidden;y(),i&&(e.hidden=!1,F.hidden=!1,n.setAttribute("aria-expanded","true"))}g.addEventListener("pointerdown",t=>{const e=N(t.target);if(e){t.preventDefault();try{g.setPointerCapture(t.pointerId)}catch{}p.press(t.pointerId,e)}});g.addEventListener("pointermove",t=>{p.hasPointer(t.pointerId)&&(t.preventDefault(),p.move(t.pointerId,be(t.clientX,t.clientY)))});g.addEventListener("pointerup",t=>p.release(t.pointerId));g.addEventListener("pointercancel",t=>p.cancel(t.pointerId));g.addEventListener("lostpointercapture",t=>p.cancel(t.pointerId));g.addEventListener("contextmenu",t=>t.preventDefault());for(const[t,e]of B.entries()){const n=-(t+1);e.addEventListener("keydown",i=>{if((i.key===" "||i.key==="Enter")&&!p.hasPointer(n)){const a=N(e);a&&(i.preventDefault(),p.press(n,a))}}),e.addEventListener("keyup",i=>{(i.key===" "||i.key==="Enter")&&p.release(n)}),e.addEventListener("blur",()=>p.release(n))}function ve(){const t=m.mode==="free";L.classList.toggle("is-selected",t),L.setAttribute("aria-pressed",String(t)),G.classList.toggle("is-selected",!t),G.setAttribute("aria-pressed",String(!t)),w.hidden=t}function X(){const t=D.find(({id:e})=>e===h.timbre);if(!t)throw new Error(`Selected timbre is unavailable: ${h.timbre}`);fe.innerHTML=q[t.id],ge.textContent=t.label,A.setAttribute("aria-label",`おと: ${t.label}`);for(const e of Y)e.setAttribute("aria-pressed",String(e.dataset.timbre===t.id));ye.innerHTML=$[k.id],me.textContent=k.displayTitle,w.setAttribute("aria-label",`きょく: ${k.title}`);for(const e of Q)e.setAttribute("aria-pressed",String(e.dataset.melody===k.id))}function T(t=!1){const e=m.target;for(const n of B)n.classList.toggle("is-target",n.dataset.note===e);ve(),X(),S!==null&&(window.clearTimeout(S),S=null),t?(v.textContent="できた！",v.classList.add("is-visible"),S=window.setTimeout(()=>{v.classList.remove("is-visible"),v.textContent="",S=null},1400)):(v.classList.remove("is-visible"),v.textContent="")}L.addEventListener("click",()=>{f(),y(),m.enterFreePlay(),T()});G.addEventListener("click",()=>{f(),y(),m.enterPractice(),T()});A.addEventListener("click",()=>W("instrument"));w.addEventListener("click",()=>W("song"));F.addEventListener("pointerdown",y);for(const t of Y)t.addEventListener("click",()=>{const e=D.find(({id:n})=>n===t.dataset.timbre);e&&(f(),h.setTimbre(e.id),y(),X())});for(const t of Q)t.addEventListener("click",()=>{const e=P.find(({id:n})=>n===t.dataset.melody);e&&(f(),k=e,m=new z(e.sequence),m.enterPractice(),y(),T())});x.addEventListener("click",()=>{h.setMuted(!h.muted),x.classList.toggle("is-muted",h.muted),x.setAttribute("aria-pressed",String(h.muted)),x.setAttribute("aria-label",h.muted?"おとを出す":"おとを消す")});document.addEventListener("pointerdown",t=>{t.target instanceof Element&&!t.target.closest("[data-selection-root]")&&y()});document.addEventListener("keydown",t=>{t.key==="Escape"&&y()});window.addEventListener("blur",f);window.addEventListener("pagehide",f);window.addEventListener("orientationchange",f);document.addEventListener("visibilitychange",()=>{document.visibilityState!=="visible"&&f()});"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js")});T();
