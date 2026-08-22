(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=n(a);fetch(a.href,r)}})();const P=[{id:"piano",label:"ピアノ",synthesis:"shared-envelope",partials:[{ratio:1,gain:.82,type:"triangle"},{ratio:2,gain:.18,type:"sine"}],envelope:{attackGain:.48,attackSeconds:.008,earlyDecayGain:.16,earlyDecaySeconds:.18,heldDecayTimeConstant:1.35,releaseTimeConstant:.16,voiceStopSeconds:.82}},{id:"xylophone",label:"もっきん",synthesis:"percussive-modal",partials:[{ratio:1,gain:.72,type:"triangle",attackSeconds:.0012,decayTimeConstant:.12},{ratio:3,gain:.28,type:"sine",attackSeconds:8e-4,decayTimeConstant:.038}],envelope:{attackGain:.28,attackSeconds:.0012,earlyDecayGain:.28,earlyDecaySeconds:.0012,heldDecayTimeConstant:.12,releaseTimeConstant:.03,voiceStopSeconds:.15},naturalStopSeconds:.42,excitation:{kind:"dry-click",durationSeconds:.014,gain:.16,attackSeconds:6e-4,decayTimeConstant:.0035,frequencyRatio:2.8,filterQ:.65,maximumFrequency:1450,lowpassFrequency:3200,lowpassQ:.55}},{id:"glockenspiel",label:"てっきん",synthesis:"shared-envelope",partials:[{ratio:1,gain:.54,type:"sine"},{ratio:2.76,gain:.2,type:"sine"},{ratio:5.4,gain:.065,type:"sine"},{ratio:8.93,gain:.018,type:"sine"}],envelope:{attackGain:.36,attackSeconds:.004,earlyDecayGain:.2,earlyDecaySeconds:.32,heldDecayTimeConstant:2.1,releaseTimeConstant:.24,voiceStopSeconds:1.25}},{id:"harp",label:"ハープ",synthesis:"plucked-string",partials:[{ratio:1,gain:.54,type:"triangle",decayTimeConstant:.72},{ratio:2.01,gain:.15,type:"sine",decayTimeConstant:.38},{ratio:3.02,gain:.06,type:"sine",decayTimeConstant:.22},{ratio:4.07,gain:.02,type:"sine",decayTimeConstant:.13}],envelope:{attackGain:1,attackSeconds:.003,earlyDecayGain:1,earlyDecaySeconds:.012,heldDecayTimeConstant:.72,releaseTimeConstant:.13,voiceStopSeconds:.78},excitation:{durationSeconds:.032,gain:.045,attackSeconds:.002,decayTimeConstant:.012,frequencyRatio:2.25,filterQ:.8}}],me=new Map(P.map(t=>[t.id,t]));function U(t){const e=me.get(t);if(!e)throw new Error(`Unknown timbre: ${t}`);return e}const p=1e-4,be=250,z=.004,j=.001;class Ee{#e=new Map;#n=new Set;#t=null;#a=null;#h=new Map;#p=!1;#l="piano";#s=0;#i=!1;#r=!1;#o=0;#c=null;#d=null;noteOn(e,n){this.noteOff(e);const i=this.#b();if(!i)return;const{context:a,master:r}=i,s=U(this.#l);a.state!=="running"&&this.#E(a,this.#s);const o=a.currentTime,l=a.createGain(),g=s.synthesis!=="shared-envelope";g?l.gain.setValueAtTime(s.envelope.attackGain,o):this.#C(l.gain,s.envelope,o),l.connect(r);const b=s.partials.map(y=>{const d=a.createOscillator();d.type=y.type,d.frequency.setValueAtTime(n*y.ratio,o);const E=a.createGain();if(g){const Q=y.attackSeconds??s.envelope.attackSeconds;E.gain.setValueAtTime(p,o),E.gain.exponentialRampToValueAtTime(y.gain,o+Q),E.gain.setTargetAtTime(p,o+(s.synthesis==="percussive-modal"?Q:s.envelope.earlyDecaySeconds),y.decayTimeConstant??s.envelope.heldDecayTimeConstant)}else E.gain.value=y.gain;return d.connect(E).connect(l),d.start(o),s.naturalStopSeconds!==void 0&&d.stop(o+s.naturalStopSeconds),d}),T=s.excitation?this.#S(a,l,n,o,s):null,G={oscillators:b,excitation:T,envelope:l,envelopeShape:s.envelope,usesNaturalPartialDecay:g,startedAt:o};if(this.#e.set(e,G),s.naturalStopSeconds!==void 0){let y=b.length;for(const d of b)d.onended=()=>{y-=1,y===0&&this.#e.get(e)===G&&this.#e.delete(e)}}}noteOff(e){const n=this.#e.get(e),i=this.#t;if(!n||!i)return;const a=i.currentTime;this.#k(n,a),n.envelope.gain.setTargetAtTime(p,a,n.envelopeShape.releaseTimeConstant),this.#M(n.excitation,a);for(const r of n.oscillators)r.stop(a+n.envelopeShape.voiceStopSeconds);this.#e.delete(e)}stopAll(){for(const e of[...this.#e.keys()])this.noteOff(e)}markLifecycleInterruption(){this.stopAll(),this.#i=this.#t!==null,this.#f()}markForegroundReturn(){const e=this.#t?.state;!this.#t||this.#i||this.#r||e!=="running"&&(this.#i=!0)}setMuted(e){if(this.#p=e,!this.#a||!this.#t)return;const n=this.#t.currentTime;this.#u(this.#a.gain,n,this.#a.gain.value),this.#a.gain.setTargetAtTime(e?p:.72,n,.012)}get muted(){return this.#p}setTimbre(e){this.#l!==e&&(U(e),this.stopAll(),this.#l=e)}get timbre(){return this.#l}get diagnostics(){return{activeVoiceCount:this.#e.size,contextGeneration:this.#s,contextState:this.#t?.state??null,needsRecovery:this.#i,resumePending:this.#r,activeTransientCount:this.#n.size}}#b(){const e=this.#t?.state;if(this.#t&&(this.#i||e==="interrupted"||e==="closed")&&this.#v(),this.#t&&this.#a)return{context:this.#t,master:this.#a};const n=window.AudioContext??window.webkitAudioContext;if(!n)return null;const i=new n({latencyHint:"interactive"}),a=i.createGain();a.gain.value=this.#p?p:.72,a.connect(i.destination),this.#s+=1;const r=this.#s;return this.#d=()=>{if(this.#t!==i||this.#s!==r)return;const s=i.state;(s==="closed"||s==="interrupted")&&(this.#i=!0)},i.addEventListener("statechange",this.#d),this.#t=i,this.#a=a,this.#i=!1,{context:i,master:a}}#E(e,n){if(this.#r)return;this.#r=!0;const i=this.#o+1;this.#o=i;let a;try{a=e.resume()}catch{this.#r=!1,this.#i=!0;return}this.#c=setTimeout(()=>{this.#t===e&&this.#s===n&&this.#o===i&&(this.#r=!1,this.#c=null,this.#i=!0,this.#o+=1)},be),a.then(()=>this.#y(e,n,i,e.state==="running"),()=>this.#y(e,n,i,!1))}#y(e,n,i,a){this.#t!==e||this.#s!==n||this.#o!==i||(this.#f(),this.#i=!a)}#f(){this.#c!==null&&(clearTimeout(this.#c),this.#c=null),this.#r=!1,this.#o+=1}#v(){const e=this.#t,n=this.#a,i=this.#d;try{this.stopAll()}catch{this.#e.clear()}this.#f(),e&&i&&e.removeEventListener("statechange",i);try{n?.disconnect()}catch{}if(e&&e.state!=="closed")try{e.close().catch(()=>{})}catch{}this.#t=null,this.#a=null,this.#d=null,this.#h.clear(),this.#n.clear(),this.#i=!1}#k(e,n){const i=Math.max(0,n-e.startedAt);this.#u(e.envelope.gain,n,e.usesNaturalPartialDecay?e.envelopeShape.attackGain:this.#T(i,e.envelopeShape))}#C(e,n,i){e.setValueAtTime(p,i),e.exponentialRampToValueAtTime(n.attackGain,i+n.attackSeconds),e.exponentialRampToValueAtTime(n.earlyDecayGain,i+n.earlyDecaySeconds),e.setTargetAtTime(p,i+n.earlyDecaySeconds,n.heldDecayTimeConstant)}#S(e,n,i,a,r){const s=r.excitation;if(!s)return null;const o=e.createBufferSource();o.buffer=this.#A(e,s.durationSeconds,s.kind==="dry-click"?610839777:324508639);const l=e.createGain();l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(s.gain,a+s.attackSeconds),l.gain.setTargetAtTime(p,a+s.attackSeconds,s.decayTimeConstant);const g=a+s.durationSeconds,b=Math.min(z,Math.max(.001,s.durationSeconds*.25)),T=g-b,G=this.#g(T-a,s.attackSeconds,s.gain,s.decayTimeConstant);if(this.#u(l.gain,T,G,0),l.gain.linearRampToValueAtTime(0,g),s.kind==="dry-click"){const d=e.createBiquadFilter(),E=e.createBiquadFilter();d.type="highpass",d.frequency.setValueAtTime(Math.min(s.maximumFrequency??1/0,i*s.frequencyRatio),a),d.Q.value=s.filterQ,E.type="lowpass",E.frequency.setValueAtTime(s.lowpassFrequency??3600,a),E.Q.value=s.lowpassQ??.5,o.connect(d).connect(E).connect(l).connect(n)}else{const d=e.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(Math.min(e.sampleRate*.42,i*s.frequencyRatio),a),d.Q.value=s.filterQ,o.connect(d).connect(l).connect(n)}o.start(a),o.stop(g+j);const y={source:o,gain:l,startedAt:a,attackSeconds:s.attackSeconds,peakGain:s.gain,decayTimeConstant:s.decayTimeConstant,fadeStartAt:T,fadeStartGain:G,naturalStopAt:g};return this.#n.add(y),o.onended=()=>this.#n.delete(y),y}#M(e,n){if(!e||!this.#n.has(e))return;const i=Math.min(e.naturalStopAt,n+z),a=this.#D(e,n);this.#u(e.gain.gain,n,a,0),e.gain.gain.linearRampToValueAtTime(0,i),e.source.stop(i+j)}#D(e,n){if(n>=e.naturalStopAt)return 0;if(n>=e.fadeStartAt){const i=(n-e.fadeStartAt)/(e.naturalStopAt-e.fadeStartAt);return e.fadeStartGain*(1-Math.min(1,Math.max(0,i)))}return this.#g(n-e.startedAt,e.attackSeconds,e.peakGain,e.decayTimeConstant)}#g(e,n,i,a){return e<=0?0:e<=n?i*(e/n):p+(i-p)*Math.exp(-(e-n)/a)}#A(e,n,i){const a=Math.max(1,Math.round(e.sampleRate*n)),r=`${a}:${i}`,s=this.#h.get(r);if(s)return s;const o=e.createBuffer(1,a,e.sampleRate),l=o.getChannelData(0);let g=i;for(let b=0;b<l.length;b+=1)g=Math.imul(g,1664525)+1013904223>>>0,l[b]=(g/2147483648-1)*(1-b/l.length);return this.#h.set(r,o),o}#u(e,n,i,a=p){if(typeof e.cancelAndHoldAtTime=="function"){e.cancelAndHoldAtTime(n);return}e.cancelScheduledValues(n),e.setValueAtTime(Math.max(a,i),n)}#T(e,n){if(e<=n.attackSeconds)return this.#m(p,n.attackGain,e/n.attackSeconds);if(e<=n.earlyDecaySeconds){const i=(e-n.attackSeconds)/(n.earlyDecaySeconds-n.attackSeconds);return this.#m(n.attackGain,n.earlyDecayGain,i)}return p+(n.earlyDecayGain-p)*Math.exp(-(e-n.earlyDecaySeconds)/n.heldDecayTimeConstant)}#m(e,n,i){return e*Math.pow(n/e,Math.min(1,Math.max(0,i)))}}function c(t,e=""){return`<svg class="ui-icon ${e}" aria-hidden="true" focusable="false" viewBox="0 0 48 48">${t}</svg>`}const X={free:c(`
    <path d="M15 34V12c5 0 8 3 8 8M36 28V7c5 0 8 3 8 8" />
    <ellipse fill="currentColor" stroke="none" cx="10.5" cy="35" rx="5.5" ry="3.75" />
    <ellipse fill="currentColor" stroke="none" cx="31.5" cy="29" rx="5.5" ry="3.75" />
  `),guide:c(`
    <path d="M4 17h40M4 26h40M4 35h40" />
    <path d="M15 34V12c5 0 8 3 8 8M36 28V7c5 0 8 3 8 8" />
    <ellipse fill="currentColor" stroke="none" cx="10.5" cy="35" rx="5.5" ry="3.75" />
    <ellipse fill="currentColor" stroke="none" cx="31.5" cy="29" rx="5.5" ry="3.75" />
  `)},ve=c(`
  <path class="icon-fill" d="M7 19h8l10-8v26l-10-8H7Z" />
  <path class="sound-wave" d="M30 18c2 1.6 3 3.6 3 6s-1 4.4-3 6M35 13c3.6 3 5.5 6.7 5.5 11S38.6 32 35 35" />
  <path class="mute-mark" d="m31 18 11 12M42 18 31 30" />
`),J=c('<path d="m12 18 12 12 12-12" />',"chevron-icon"),I={piano:c(`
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
  `)},_={twinkle:c(`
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
  `),butterfly:c(`
    <path d="M23 20C20 11 14 7 9 10c-6 3-5 12 4 17-7 4-7 12-2 15 5 3 10-3 13-11" />
    <path d="M25 20c3-9 9-13 14-10 6 3 5 12-4 17 7 4 7 12 2 15-5 3-10-3-13-11" />
    <path d="M24 19v20M23 18c-1-5-4-8-8-9M25 18c1-5 4-8 8-9" />
    <circle class="icon-fill" cx="24" cy="19" r="2.5" />
  `),bee:c(`
    <path d="M19 22c-5-7-3-14 3-14s9 7 7 14M30 22c0-7 5-12 10-10 6 2 5 9-1 12" />
    <path d="M16 22h15c7 0 12 3 12 8s-5 8-12 8H16c-5 0-9-3-9-8s4-8 9-8Z" />
    <circle class="icon-fill" cx="12" cy="28.5" r="1.6" />
    <path d="M18 22c-2 5-2 11 0 16M27 22c-1.7 5-1.7 11 0 16M35 23c-1.2 4-1.2 10 0 14M42.5 27.5 46 30l-3.5 2.5" />
  `),jingle:c(`
    <path d="M9 34h19l-3-5v-7c0-6-3-10-7-10s-7 4-7 10v7l-2 5Z" />
    <path d="M14 38c2 4 7 4 9 0M18 12V8" />
    <path d="M28 18c5-2 9 3 9 9v3l3 5H29" />
    <path d="M31 39c2 3 6 3 7-1M33 17v-4" />
  `),musunde:c(`
    <path d="M3 24c0-3 2-5 5-5 1-3 4-3 5-1 2-2 5-1 5 2 2 0 3 2 3 4v8c0 6-4 10-9 10s-9-4-9-10v-8Z" />
    <path d="M7 20v5m5-7v7m5-5v5M4 28h13l-4 6H7" />
    <path d="M31 42c-2-3-3-6-3-10l-4-4c-2-2 1-5 3-3l3 3V13c0-2 4-2 4 0v10V9c0-2 4-2 4 0v14-11c0-2 4-2 4 0v13-8c0-2 4-2 4 0v14c0 7-4 11-10 11h-5Z" />
  `),birthday:c(`
    <path d="M8 23h32v18H8zM8 31h32M13 23v-6h22v6" />
    <path d="M18 17v-6M24 17V9M30 17v-6" />
    <path class="icon-fill" d="M16.5 8.5c0-2 1.5-4 1.5-4s1.5 2 1.5 4a1.5 1.5 0 1 1-3 0ZM22.5 6.5c0-2 1.5-4 1.5-4s1.5 2 1.5 4a1.5 1.5 0 1 1-3 0ZM28.5 8.5c0-2 1.5-4 1.5-4s1.5 2 1.5 4a1.5 1.5 0 1 1-3 0Z" />
    <path d="M8 31c4 4 8-4 12 0s8-4 12 0 8 0 8 0" />
  `),london:c(`
    <path d="M5 12h38v9H5z" />
    <path d="M8 21v20h10v-7c0-7 2-11 6-11s6 4 6 11v7h10V21" />
    <path d="M4 41h40M8 28h10M30 28h10" />
  `),kakkou:c(`
    <circle cx="34" cy="15" r="7" />
    <path d="m41 14 6 3-6 3M34 22c-1 11-9 18-20 17-6-1-10-5-11-11 5 2 10 0 14-5 4-5 10-6 17-1Z" />
    <path d="M16 27c4-3 9-3 13 0-3 6-8 8-13 7ZM7 30 2 24M7 32l-5 4" />
    <circle class="icon-fill" cx="35" cy="14" r="1.5" />
    <path d="M17 39v6M26 38v7M14 45h6M23 45h6" />
  `)};class ke{#e=new Map;#n;constructor(e){this.#n=e}press(e,n){this.#e.has(e)||this.#e.set(e,null),this.move(e,n)}move(e,n){if(!this.#e.has(e))return!1;const i=this.#e.get(e)??null;return i===n?!1:(i&&this.#n.noteStopped(e,i),this.#e.set(e,n),n&&this.#n.noteStarted(e,n),this.#t(),!0)}release(e){if(!this.#e.has(e))return!1;const n=this.#e.get(e)??null;return n&&this.#n.noteStopped(e,n),this.#e.delete(e),this.#t(),!0}cancel(e){return this.release(e)}releaseAll(){if(this.#e.size!==0){for(const[e,n]of this.#e)n&&this.#n.noteStopped(e,n);this.#e.clear(),this.#t()}}hasPointer(e){return this.#e.has(e)}noteForPointer(e){return this.#e.get(e)??null}activeNotes(){return new Set([...this.#e.values()].filter(e=>e!==null))}get pointerCount(){return this.#e.size}#t(){this.#n.stateChanged(this.activeNotes())}}function ee(t){return t==="one"}function Ce(t,e,n,i){return t===e?t:(i.releaseAllNotes(),i.closeTransientUi(),e==="two"&&n==="practice"&&i.enterFreePlay(),i.renderKeyboard(e),i.renderState(e),e)}const K=[{id:"twinkle",title:"きらきらぼし",displayTitle:"きらきらぼし",sequence:["C4","C4","G4","G4","A4","A4","G4","F4","F4","E4","E4","D4","D4","C4"]},{id:"mary",title:"メリーさんのひつじ",displayTitle:"メリーさん",sequence:["E4","D4","C4","D4","E4","E4","E4","D4","D4","D4","E4","G4","G4","E4","D4","C4","D4","E4","E4","E4","E4","D4","D4","E4","D4","C4"]},{id:"frog",title:"かえるのうた",displayTitle:"かえる",sequence:["C4","D4","E4","F4","E4","D4","C4","E4","F4","G4","A4","G4","F4","E4","C4","C4","C4","C4","C4","C4","D4","D4","E4","E4","F4","F4","E4","D4","C4"]},{id:"koinobori",title:"こいのぼり",displayTitle:"こいのぼり",sequence:["E4","D4","C4","D4","E4","A4","G4","E4","E4","E4","D4","C4","D4","C4","D4","E4","G4","A4","A4","G4","E4","G4","G4","E4","D4","C4"]},{id:"snail",title:"でんでんむし",displayTitle:"でんでんむし",sequence:["G4","G4","G4","E4","C4","C4","C4","D4","E4","E4","D4","C4","D4","E4","G4","G4","A4","G4","G4","G4","E4","D4","D4","C4","D4","E4","G4","C5","C5","G4","E4","A4","A4","E4","C4","E4","E4","D4","C4"]},{id:"butterfly",title:"ちょうちょ",displayTitle:"ちょうちょ",sequence:["G4","E4","E4","F4","D4","D4","C4","D4","E4","F4","G4","G4","G4","G4","E4","E4","F4","D4","D4","C4","E4","G4","G4","E4","D4","D4","D4","D4","D4","E4","F4","E4","E4","E4","E4","E4","F4","G4","G4","E4","E4","F4","D4","D4","C4","E4","G4","G4","E4"]},{id:"bee",title:"ぶんぶんぶん",displayTitle:"ぶんぶんぶん",sequence:["G4","F4","E4","D4","E4","F4","D4","C4","E4","F4","G4","E4","D4","E4","F4","D4","E4","F4","G4","E4","D4","E4","F4","D4","G4","F4","E4","D4","E4","F4","D4","C4"]},{id:"jingle",title:"ジングルベル",displayTitle:"ジングルベル",sequence:["E4","E4","E4","E4","E4","E4","E4","G4","C4","D4","E4","F4","F4","F4","F4","F4","E4","E4","E4","E4","D4","D4","E4","D4","G4","E4","E4","E4","E4","E4","E4","E4","G4","C4","D4","E4","F4","F4","F4","F4","F4","E4","E4","E4","G4","G4","F4","D4","C4"]},{id:"musunde",title:"むすんでひらいて",displayTitle:"むすんでひらいて",sequence:["E4","E4","D4","C4","C4","D4","D4","E4","D4","C4","G4","G4","F4","E4","E4","D4","C4","D4","E4","C4","E4","E4","F4","G4","G4","A4","A4","G4","F4","E4","E4","E4","F4","G4","G4","A4","A4","G4","E4","E4","D4","C4","C4","D4","D4","E4","D4","C4","G4","G4","F4","E4","E4","D4","C4","D4","E4","C4"]},{id:"birthday",title:"ハッピーバースデートゥーユー",displayTitle:"ハッピーバースデー",controlTitle:"ハッピーバースデー",sequence:["C4","C4","D4","C4","F4","E4","C4","C4","D4","C4","G4","F4","C4","C4","C5","A4","F4","E4","D4","A#4","A#4","A4","F4","G4","F4"]},{id:"london",title:"ロンドンばし",displayTitle:"ロンドンばし",sequence:["G4","A4","G4","F4","E4","F4","G4","D4","E4","F4","E4","F4","G4","G4","A4","G4","F4","E4","F4","G4","D4","G4","E4","C4"]},{id:"kakkou",title:"かっこう",displayTitle:"かっこう",sequence:["G4","E4","G4","E4","D4","C4","D4","C4","D4","D4","E4","F4","D4","E4","E4","F4","G4","E4","G4","E4","G4","E4","F4","E4","D4","C4"]}],Se=new Map(K.map(t=>[t.id,t]));function Me(t){const e=Se.get(t);if(!e)throw new Error(`Unknown melody: ${t}`);return e}const B=Me("twinkle"),N=[{id:"C4",frequency:261.6256,kind:"white",label:"ド",ariaLabel:"ド"},{id:"D4",frequency:293.6648,kind:"white",label:"レ",ariaLabel:"レ"},{id:"E4",frequency:329.6276,kind:"white",label:"ミ",ariaLabel:"ミ"},{id:"F4",frequency:349.2282,kind:"white",label:"ファ",ariaLabel:"ファ"},{id:"G4",frequency:391.9954,kind:"white",label:"ソ",ariaLabel:"ソ"},{id:"A4",frequency:440,kind:"white",label:"ラ",ariaLabel:"ラ"},{id:"B4",frequency:493.8833,kind:"white",label:"シ",ariaLabel:"シ"},{id:"C5",frequency:523.2511,kind:"white",label:"ド",ariaLabel:"高いド"}],H=[{id:"C#4",frequency:277.1826,kind:"black",ariaLabel:"ドのシャープ",blackSlot:1},{id:"D#4",frequency:311.127,kind:"black",ariaLabel:"レのシャープ",blackSlot:2},{id:"F#4",frequency:369.9944,kind:"black",ariaLabel:"ファのシャープ",blackSlot:4},{id:"G#4",frequency:415.3047,kind:"black",ariaLabel:"ソのシャープ",blackSlot:5},{id:"A#4",frequency:466.1638,kind:"black",ariaLabel:"ラのシャープ",blackSlot:6}],De=[{id:"D5",frequency:587.3295,kind:"white",label:"レ",ariaLabel:"高いレ"},{id:"E5",frequency:659.2551,kind:"white",label:"ミ",ariaLabel:"高いミ"},{id:"F5",frequency:698.4565,kind:"white",label:"ファ",ariaLabel:"高いファ"},{id:"G5",frequency:783.9909,kind:"white",label:"ソ",ariaLabel:"高いソ"},{id:"A5",frequency:880,kind:"white",label:"ラ",ariaLabel:"高いラ"},{id:"B5",frequency:987.7666,kind:"white",label:"シ",ariaLabel:"高いシ"},{id:"C6",frequency:1046.5023,kind:"white",label:"ド",ariaLabel:"さらに高いド"}],Ae=[{id:"C#5",frequency:554.3653,kind:"black",ariaLabel:"高いドのシャープ",blackSlot:8},{id:"D#5",frequency:622.254,kind:"black",ariaLabel:"高いレのシャープ",blackSlot:9},{id:"F#5",frequency:739.9888,kind:"black",ariaLabel:"高いファのシャープ",blackSlot:11},{id:"G#5",frequency:830.6094,kind:"black",ariaLabel:"高いソのシャープ",blackSlot:12},{id:"A#5",frequency:932.3275,kind:"black",ariaLabel:"高いラのシャープ",blackSlot:13}];[...N,...H];const te=[...N,...De],ne=[...H,...Ae],Te=[...te,...ne],ie=Te,Ge={one:{id:"one",label:"1オク",ariaLabel:"1オクターブ",whiteKeys:N,blackKeys:H},two:{id:"two",label:"2オク",ariaLabel:"2オクターブ",whiteKeys:te,blackKeys:ne}},R="one",ae=new Map(ie.map(t=>[t.id,t]));function we(t){const e=ae.get(t);if(!e)throw new Error(`Unknown piano note: ${t}`);return e}function Le(t){return ae.has(t)}function se(t){return Ge[t]}const Fe=B.sequence;class re{constructor(e=Fe){if(this.sequence=e,e.length===0)throw new Error("Practice sequence must contain at least one note")}sequence;#e="free";#n=0;#t=!1;enterFreePlay(){this.#e="free",this.#n=0,this.#t=!1}enterPractice(){this.#e="practice",this.#n=0,this.#t=!1}acceptNote(e){return this.#e!=="practice"||this.#t||e!==this.target?{accepted:!1,completed:this.#t,target:this.target}:(this.#n+=1,this.#t=this.#n>=this.sequence.length,{accepted:!0,completed:this.#t,target:this.target})}get mode(){return this.#e}get target(){return this.#e!=="practice"||this.#t?null:this.sequence[this.#n]??null}get completed(){return this.#t}get step(){return this.#n}}const oe=document.querySelector("#app");if(!oe)throw new Error("App root is missing");function ce(t){const e=se(t),n=e.whiteKeys.map(a=>`
    <button class="piano-key white-key" type="button" data-note="${a.id}"
      aria-label="${a.ariaLabel}" aria-pressed="false">
      <span class="note-label" aria-hidden="true">${a.label}</span>
    </button>`).join(""),i=e.blackKeys.map(a=>`
    <button class="piano-key black-key" type="button" data-note="${a.id}"
      aria-label="${a.ariaLabel}" aria-pressed="false"
      style="--black-left: ${((a.blackSlot??0)/e.whiteKeys.length*100).toFixed(4)}%"></button>`).join("");return`
    <div class="white-keys">${n}</div>
    <div class="black-keys" aria-hidden="false">${i}</div>`}const qe=P.map(t=>`
    <button class="choice-button timbre-choice" type="button" data-timbre="${t.id}"
      aria-pressed="${t.id==="piano"}">
      <span class="choice-icon">${I[t.id]}</span>
      <span>${t.label}</span>
    </button>`).join("");function le(t){return t.controlTitle??t.title}const xe=K.map(t=>`
    <button class="choice-button melody-choice" type="button" data-melody="${t.id}"
      aria-label="${t.title}" aria-pressed="${t.id===B.id}">
      <span class="choice-icon">${_[t.id]}</span>
      <span class="choice-label choice-label-full">${le(t)}</span>
      <span class="choice-label choice-label-compact">${t.displayTitle}</span>
    </button>`).join("");oe.innerHTML=`
  <div class="app-shell">
    <header class="toolbar">
      <div class="brand-panel">
        <h1>こどもピアノ</h1>
      </div>

      <div class="toolbar-actions">
        <div class="primary-controls">
          <nav class="mode-switch" aria-label="えんそうモード">
            <button class="mode-button is-selected" id="free-mode" type="button" aria-pressed="true">
              ${X.free}<span>じゆう</span>
            </button>
            <button class="mode-button" id="practice-mode" type="button" aria-pressed="false">
              ${X.guide}<span>がいど</span>
            </button>
          </nav>
          <div class="range-switch" role="group" aria-label="けんばんのはんい">
            <button class="range-button is-selected" type="button" data-keyboard-range="one"
              aria-pressed="true" aria-label="1オクターブ">1オク</button>
            <button class="range-button" type="button" data-keyboard-range="two"
              aria-pressed="false" aria-label="2オクターブ">2オク</button>
          </div>
        </div>
        <div class="utility-controls">
          <div class="selection-root song-selection" data-selection-root>
            <button class="selector-trigger song-trigger" id="song-trigger" type="button"
              aria-haspopup="true" aria-expanded="false" aria-controls="song-panel" hidden>
              <span class="trigger-icon" id="song-trigger-icon">${_.twinkle}</span>
              <span class="trigger-label" id="song-trigger-label">きらきらぼし</span>${J}
            </button>
            <div class="selection-panel song-panel" id="song-panel" aria-label="きょくをえらぶ" hidden>
              ${xe}
            </div>
          </div>
          <div class="selection-root instrument-selection" data-selection-root>
            <button class="selector-trigger instrument-trigger" id="instrument-trigger" type="button"
              aria-haspopup="true" aria-expanded="false" aria-controls="instrument-panel">
              <span class="trigger-icon" id="instrument-trigger-icon">${I.piano}</span>
              <span class="trigger-label" id="instrument-trigger-label">ピアノ</span>${J}
            </button>
            <div class="selection-panel instrument-panel" id="instrument-panel" aria-label="おとをえらぶ" hidden>
              ${qe}
            </div>
          </div>
          <button class="sound-button" id="sound-toggle" type="button" aria-pressed="false" aria-label="おとを消す">
            ${ve}<span class="sound-label">おと</span>
          </button>
        </div>
      </div>
      <p class="success-message" id="success-message" role="status" aria-live="polite"></p>
    </header>

    <div class="selection-backdrop" id="selection-backdrop" aria-hidden="true" hidden></div>

    <main class="piano-stage">
      <div class="piano" id="piano" data-range="${R}"
        aria-label="ピアノのけんばん（1オクターブ）">
        ${ce(R)}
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
  </div>`;function f(t){const e=document.querySelector(t);if(!e)throw new Error(`Required element not found: ${t}`);return e}const h=f("#piano"),V=f("#free-mode"),x=f("#practice-mode"),q=f("#sound-toggle"),$=f("#instrument-trigger"),de=f("#instrument-panel"),Pe=f("#instrument-trigger-icon"),$e=f("#instrument-trigger-label"),L=f("#song-trigger"),ue=f("#song-panel"),Oe=f("#song-trigger-icon"),Re=f("#song-trigger-label"),C=f("#success-message"),Z=f("#selection-backdrop");let Y=[...document.querySelectorAll("[data-note]")];const he=[...document.querySelectorAll("[data-timbre]")],pe=[...document.querySelectorAll("[data-melody]")],fe=[...document.querySelectorAll("[data-keyboard-range]")],u=new Ee;let S=B,v=new re(S.sequence),M=R,w=null;const W=new Map(ie.map((t,e)=>[t.id,-(e+1)])),m=new ke({noteStarted(t,e){u.noteOn(t,we(e).frequency);const n=v.acceptNote(e);n.accepted&&A(n.completed)},noteStopped(t){u.noteOff(t)},stateChanged(t){for(const e of Y){const n=e.dataset.note,i=n?t.has(n):!1;e.classList.toggle("is-pressed",i),e.setAttribute("aria-pressed",String(i))}}});function F(t){if(!(t instanceof Element))return null;const e=t.closest("[data-note]"),n=e?.dataset.note;return n&&Le(n)&&h.contains(e)?n:null}function Ve(t,e){return F(document.elementFromPoint(t,e))}function D(){m.releaseAll(),u.stopAll()}function O(){m.releaseAll(),u.markLifecycleInterruption()}function Ie(t){const e=se(t);h.dataset.range=t,h.setAttribute("aria-label",`ピアノのけんばん（${e.ariaLabel}）`),h.innerHTML=ce(t),Y=[...h.querySelectorAll("[data-note]")]}function k(){de.hidden=!0,ue.hidden=!0,Z.hidden=!0,$.setAttribute("aria-expanded","false"),L.setAttribute("aria-expanded","false")}function ye(t){D();const e=t==="instrument"?de:ue,n=t==="instrument"?$:L,i=e.hidden;k(),i&&(e.hidden=!1,Z.hidden=!1,n.setAttribute("aria-expanded","true"))}h.addEventListener("pointerdown",t=>{const e=F(t.target);if(e){t.preventDefault();try{h.setPointerCapture(t.pointerId)}catch{}m.press(t.pointerId,e)}});h.addEventListener("pointermove",t=>{m.hasPointer(t.pointerId)&&(t.preventDefault(),m.move(t.pointerId,Ve(t.clientX,t.clientY)))});h.addEventListener("pointerup",t=>m.release(t.pointerId));h.addEventListener("pointercancel",t=>m.cancel(t.pointerId));h.addEventListener("lostpointercapture",t=>m.cancel(t.pointerId));h.addEventListener("contextmenu",t=>t.preventDefault());h.addEventListener("keydown",t=>{const e=F(t.target),n=e?W.get(e):void 0;e!==null&&n!==void 0&&(t.key===" "||t.key==="Enter")&&!m.hasPointer(n)&&(t.preventDefault(),m.press(n,e))});h.addEventListener("keyup",t=>{const e=F(t.target),n=e?W.get(e):void 0;n!==void 0&&(t.key===" "||t.key==="Enter")&&m.release(n)});h.addEventListener("focusout",t=>{const e=F(t.target),n=e?W.get(e):void 0;n!==void 0&&m.release(n)});function _e(){const t=v.mode==="free",e=ee(M);V.classList.toggle("is-selected",t),V.setAttribute("aria-pressed",String(t)),x.classList.toggle("is-selected",!t),x.setAttribute("aria-pressed",String(!t)),x.hidden=!e,L.hidden=t||!e}function Ke(){for(const t of fe){const e=t.dataset.keyboardRange===M;t.classList.toggle("is-selected",e),t.setAttribute("aria-pressed",String(e))}}function ge(){const t=P.find(({id:e})=>e===u.timbre);if(!t)throw new Error(`Selected timbre is unavailable: ${u.timbre}`);Pe.innerHTML=I[t.id],$e.textContent=t.label,$.setAttribute("aria-label",`おと: ${t.label}`);for(const e of he)e.setAttribute("aria-pressed",String(e.dataset.timbre===t.id));Oe.innerHTML=_[S.id],Re.textContent=le(S),L.setAttribute("aria-label",`きょく: ${S.title}`);for(const e of pe)e.setAttribute("aria-pressed",String(e.dataset.melody===S.id))}function A(t=!1){const e=v.target;for(const n of Y)n.classList.toggle("is-target",n.dataset.note===e);_e(),Ke(),ge(),w!==null&&(window.clearTimeout(w),w=null),t?(C.textContent="できた！",C.classList.add("is-visible"),w=window.setTimeout(()=>{C.classList.remove("is-visible"),C.textContent="",w=null},1400)):(C.classList.remove("is-visible"),C.textContent="")}V.addEventListener("click",()=>{D(),k(),v.enterFreePlay(),A()});x.addEventListener("click",()=>{ee(M)&&(D(),k(),v.enterPractice(),A())});for(const t of fe)t.addEventListener("click",()=>{const e=t.dataset.keyboardRange;e!=="one"&&e!=="two"||(M=Ce(M,e,v.mode,{releaseAllNotes:D,closeTransientUi:k,enterFreePlay:()=>v.enterFreePlay(),renderKeyboard:Ie,renderState(n){M=n,A()}}))});$.addEventListener("click",()=>ye("instrument"));L.addEventListener("click",()=>ye("song"));Z.addEventListener("pointerdown",k);for(const t of he)t.addEventListener("click",()=>{const e=P.find(({id:n})=>n===t.dataset.timbre);e&&(D(),u.setTimbre(e.id),k(),ge())});for(const t of pe)t.addEventListener("click",()=>{const e=K.find(({id:n})=>n===t.dataset.melody);e&&(D(),S=e,v=new re(e.sequence),v.enterPractice(),k(),A())});q.addEventListener("click",()=>{u.setMuted(!u.muted),q.classList.toggle("is-muted",u.muted),q.setAttribute("aria-pressed",String(u.muted)),q.setAttribute("aria-label",u.muted?"おとを出す":"おとを消す")});document.addEventListener("pointerdown",t=>{t.target instanceof Element&&!t.target.closest("[data-selection-root]")&&k()});document.addEventListener("keydown",t=>{t.key==="Escape"&&k()});window.addEventListener("blur",O);window.addEventListener("focus",()=>u.markForegroundReturn());window.addEventListener("pagehide",O);window.addEventListener("pageshow",()=>u.markForegroundReturn());window.addEventListener("orientationchange",O);document.addEventListener("visibilitychange",()=>{document.visibilityState!=="visible"?O():u.markForegroundReturn()});"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js")});A();
