var E=[{mode:"manifold",code:"01",title:"Loss Manifold",tag:"-\u2207L(\u03B8)",descriptionHtml:"Shows how a machine learning model optimizes parameters during training. Nested elevation rings map the loss surface: <strong>outer rings represent high error and the inner ring marks minimum loss L(\u03B8)</strong>. Momentum particles step downhill into the lowest-error valley, and moving your pointer shifts that target valley live."},{mode:"dag",code:"02",title:"Staged DAG",tag:"Graph",descriptionHtml:"Models a <strong>Directed Acyclic Graph (DAG)</strong> pipeline where signals move forward across five stages with zero cycles. Packets route left-to-right from input ingestion through parallel processing nodes, evaluation gates, and final output.",linkLabel:"IntelliNode Flows \u2197",linkUrl:"https://www.intellinode.ai/docs/python/flows/get-started"},{mode:"ensemble",code:"03",title:"Consensus Ring",tag:"IEEE",descriptionHtml:"Represents a collaborative <strong>6-cluster consensus ring</strong> from peer-reviewed ML research. Six specialist node clusters surround a central verification hub, cross-checking signals around the ring and reporting to the hub to verify predictions.",linkLabel:"IEEE CIBCB Paper \u2197",linkUrl:"https://ieeexplore.ieee.org/document/11177136"}];function M(t){return t==="manifold"?`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
      <ellipse cx="132" cy="58" rx="72" ry="41" fill="none" stroke="var(--mc-line)" stroke-width="1.3" />
      <ellipse cx="135" cy="58" rx="51" ry="29" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.4" stroke-width="1.4" />
      <ellipse cx="138" cy="58" rx="31" ry="17.5" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.75" stroke-width="1.5" />
      <ellipse cx="140" cy="58" rx="13" ry="7.5" fill="none" stroke="var(--mc-accent)" stroke-width="1.7" />
      <circle cx="140" cy="58" r="3.4" fill="var(--mc-accent)" />
      <path d="M 28 25 C 62 31, 94 48, 135 57" fill="none" stroke="var(--mc-primary)" stroke-width="1.8" class="mc-flow" />
      <circle cx="28" cy="25" r="3.4" fill="var(--mc-primary)" />
      <text x="12" y="16" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">High error</text>
      <text x="114" y="114" fill="var(--mc-ink)" font-size="10.5" font-family="var(--mc-mono)">Min L(\u03B8)</text>
    </svg>`:t==="dag"?`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
      <path d="M 26 60 C 54 60, 54 28, 86 28" fill="none" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
      <path d="M 26 60 C 54 60, 54 60, 86 60" fill="none" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
      <path d="M 26 60 C 54 60, 54 92, 86 92" fill="none" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
      <path d="M 86 28 C 116 28, 116 44, 146 44" fill="none" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
      <path d="M 86 60 C 116 60, 116 44, 146 44" fill="none" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
      <path d="M 86 60 C 116 60, 116 76, 146 76" fill="none" stroke="var(--mc-accent)" stroke-width="1.5" class="mc-flow" />
      <path d="M 86 92 C 116 92, 116 76, 146 76" fill="none" stroke="var(--mc-accent)" stroke-width="1.5" class="mc-flow" />
      <path d="M 146 44 C 170 44, 172 60, 194 60" fill="none" stroke="var(--mc-accent)" stroke-width="1.7" class="mc-flow" />
      <path d="M 146 76 C 170 76, 172 60, 194 60" fill="none" stroke="var(--mc-accent)" stroke-width="1.7" class="mc-flow" />
      <circle cx="26" cy="60" r="4.8" fill="var(--mc-primary)" />
      <circle cx="86" cy="28" r="4.2" fill="var(--mc-primary)" />
      <circle cx="86" cy="60" r="4.2" fill="var(--mc-primary)" />
      <circle cx="86" cy="92" r="4.2" fill="var(--mc-primary)" />
      <circle cx="146" cy="44" r="4.2" fill="var(--mc-accent)" />
      <circle cx="146" cy="76" r="4.2" fill="var(--mc-accent)" />
      <circle cx="194" cy="60" r="5.2" fill="var(--mc-accent)" />
      <text x="11" y="114" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">Input</text>
      <text x="68" y="114" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">Stages</text>
      <text x="133" y="114" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">Eval</text>
      <text x="180" y="114" fill="var(--mc-ink)" font-size="10.5" font-family="var(--mc-mono)">Out</text>
    </svg>`:`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
    <circle cx="110" cy="62" r="42" fill="none" stroke="var(--mc-line)" stroke-dasharray="4 4" stroke-width="1.3" />
    <line x1="110" y1="20" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <line x1="146" y1="41" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <line x1="146" y1="83" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <line x1="110" y1="104" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <line x1="74" y1="83" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <line x1="74" y1="41" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <circle cx="110" cy="20" r="4.3" fill="var(--mc-primary)" />
    <circle cx="146" cy="41" r="4.3" fill="var(--mc-primary)" />
    <circle cx="146" cy="83" r="4.3" fill="var(--mc-primary)" />
    <circle cx="110" cy="104" r="4.3" fill="var(--mc-primary)" />
    <circle cx="74" cy="83" r="4.3" fill="var(--mc-primary)" />
    <circle cx="74" cy="41" r="4.3" fill="var(--mc-primary)" />
    <circle cx="110" cy="62" r="6.2" fill="var(--mc-accent)" />
    <text x="156" y="66" fill="var(--mc-ink)" font-size="10.5" font-family="var(--mc-mono)">Hub</text>
  </svg>`}var b="manifold-canvas-explainer-styles";function w(){if(typeof document>"u"||document.getElementById(b))return;let t=document.createElement("style");t.id=b,t.textContent=`
:root {
  --mc-bg: #F4F2EC;
  --mc-card: #FAF9F5;
  --mc-ink: #181715;
  --mc-soft: #4F4D46;
  --mc-muted: #7C786F;
  --mc-line: #E0DDD4;
  --mc-line-strong: #C9C4B8;
  --mc-primary: #1E436E;
  --mc-primary-soft: rgba(30, 67, 110, 0.09);
  --mc-accent: #C2410C;
  --mc-glass: rgba(250, 249, 245, 0.84);
  --mc-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --mc-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
html[data-surface="lab"], html[data-theme="dark"], html.dark {
  --mc-bg: #121211;
  --mc-card: #1A1A18;
  --mc-ink: #F2EFE9;
  --mc-soft: #B5B0A6;
  --mc-muted: #7D7970;
  --mc-line: #2C2B28;
  --mc-line-strong: #3E3C37;
  --mc-primary: #7CA8D8;
  --mc-primary-soft: rgba(124, 168, 216, 0.14);
  --mc-accent: #E87246;
  --mc-glass: rgba(26, 26, 24, 0.84);
}
.mc-tuner { position: absolute; top: 16px; right: 16px; z-index: 30; font-family: var(--mc-sans); }
.mc-trigger {
  display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px;
  border-radius: 999px; border: 1px solid var(--mc-line); background: var(--mc-glass);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  color: var(--mc-soft); font-family: var(--mc-mono); font-size: 11px; cursor: pointer;
}
.mc-trigger:hover, .mc-tuner.open .mc-trigger { border-color: var(--mc-primary); color: var(--mc-ink); }
.mc-code { color: var(--mc-primary); font-weight: 600; }
.mc-slip { max-width: 0; opacity: 0; overflow: hidden; white-space: nowrap; transition: max-width 0.45s ease, opacity 0.3s ease; }
.mc-tuner.peeking .mc-slip, .mc-tuner:not(.open) .mc-trigger:hover .mc-slip { max-width: 140px; opacity: 1; }
.mc-popover {
  position: absolute; top: calc(100% + 7px); right: 0; width: 228px; padding: 6px;
  border-radius: 12px; background: var(--mc-card); border: 1px solid var(--mc-line-strong);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.18); opacity: 0; visibility: hidden; pointer-events: none;
  transform: translateY(-5px) scale(0.97); transition: opacity 0.18s ease, transform 0.2s ease, visibility 0.18s;
}
.mc-tuner.open .mc-popover { opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0) scale(1); }
.mc-pop-head { font-family: var(--mc-mono); font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.07em; color: var(--mc-muted); padding: 5px 9px 6px; }
.mc-opt {
  width: 100%; border: none; background: transparent; color: var(--mc-ink); padding: 8px 9px;
  border-radius: 8px; display: flex; align-items: center; justify-content: space-between; gap: 8px; cursor: pointer; font-size: 13px;
}
.mc-opt:hover { background: var(--mc-bg); }
.mc-opt.active { background: var(--mc-primary-soft); }
.mc-opt code { font-family: var(--mc-mono); font-size: 10.5px; color: var(--mc-primary); margin-right: 5px; }
.mc-opt-meta { font-family: var(--mc-mono); font-size: 10px; color: var(--mc-muted); }
.mc-div { height: 1px; background: var(--mc-line); margin: 5px 4px; }
.mc-backdrop {
  position: fixed; inset: 0; z-index: 9100; background: rgba(16, 16, 15, 0.54);
  backdrop-filter: blur(7px); -webkit-backdrop-filter: blur(7px);
  display: flex; align-items: center; justify-content: center; padding: 20px; font-family: var(--mc-sans);
}
.mc-backdrop[hidden] { display: none !important; }
.mc-modal {
  width: 100%; max-width: 940px; max-height: 88vh; overflow-y: auto;
  background: var(--mc-card); color: var(--mc-ink); border: 1px solid var(--mc-line-strong);
  border-radius: 16px; box-shadow: 0 28px 72px rgba(0, 0, 0, 0.28); padding: 24px;
}
.mc-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding-bottom: 14px; margin-bottom: 18px; border-bottom: 1px solid var(--mc-line); }
.mc-kicker { display: block; font-family: var(--mc-mono); font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--mc-accent); margin-bottom: 4px; }
.mc-head h3 { margin: 0; font-size: 21px; font-weight: 600; letter-spacing: -0.02em; }
.mc-close { font-family: var(--mc-mono); font-size: 10.5px; padding: 5px 10px; border-radius: 7px; border: 1px solid var(--mc-line); background: var(--mc-bg); color: var(--mc-soft); cursor: pointer; }
.mc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
@media (max-width: 820px) { .mc-grid { grid-template-columns: 1fr; } }
.mc-card { background: var(--mc-bg); border: 1px solid var(--mc-line); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; }
.mc-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
.mc-card-top code { font-family: var(--mc-mono); font-size: 11px; color: var(--mc-primary); margin-right: 4px; }
.mc-tag { font-family: var(--mc-mono); font-size: 10.5px; color: var(--mc-muted); }
.mc-svg { width: 100%; height: auto; display: block; background: var(--mc-card); border: 1px solid var(--mc-line); border-radius: 8px; padding: 6px; margin-bottom: 12px; }
@keyframes mcDash { from { stroke-dashoffset: 28; } to { stroke-dashoffset: 0; } }
.mc-flow { stroke-dasharray: 4 3; animation: mcDash 1.6s linear infinite; }
.mc-card p { margin: 0; font-size: 13.5px; line-height: 1.54; color: var(--mc-soft); }
.mc-card p strong { color: var(--mc-ink); }
.mc-actions { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 10px; border-top: 1px solid var(--mc-line); }
.mc-link { font-family: var(--mc-mono); font-size: 11.5px; color: var(--mc-primary); text-decoration: none; }
.mc-link:hover { text-decoration: underline; }
.mc-try { font-family: var(--mc-mono); font-size: 11px; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--mc-line-strong); background: var(--mc-card); color: var(--mc-ink); cursor: pointer; margin-left: auto; }
.mc-try:hover { border-color: var(--mc-primary); color: var(--mc-primary); }
`,document.head.appendChild(t)}function L(t={}){w();let l=t.cards||E,m=t.kicker||"Mathematical Topologies",c=t.title||"How the Simulations Work",e=document.createElement("div");e.className="mc-backdrop",e.hidden=!0;let u=l.map(r=>{let n=r.linkUrl&&r.linkLabel?`<a class="mc-link" href="${r.linkUrl}" target="_blank" rel="noopener">${r.linkLabel}</a>`:"";return`<article class="mc-card">
        <div>
          <div class="mc-card-top">
            <span><code>${r.code}</code><strong>${r.title}</strong></span>
            <span class="mc-tag">${r.tag}</span>
          </div>
          ${M(r.mode)}
          <p>${r.descriptionHtml}</p>
        </div>
        <div class="mc-actions">
          ${n}
          <button type="button" class="mc-try" data-mc-try="${r.mode}">Preview ${r.code} \u2192</button>
        </div>
      </article>`}).join("");e.innerHTML=`<div class="mc-modal" role="dialog" aria-modal="true" aria-label="${c}">
    <div class="mc-head">
      <div>
        <span class="mc-kicker">${m}</span>
        <h3>${c}</h3>
      </div>
      <button type="button" class="mc-close" data-mc-close>ESC</button>
    </div>
    <div class="mc-grid">${u}</div>
  </div>`,document.body.appendChild(e);let p=e.querySelector("[data-mc-close]");function d(){e.hidden=!1,document.body.style.overflow="hidden",p?.focus()}function a(){e.hidden||(e.hidden=!0,document.body.style.overflow="")}p?.addEventListener("click",a),e.addEventListener("click",r=>{r.target===e&&a()}),e.querySelectorAll("[data-mc-try]").forEach(r=>{r.addEventListener("click",()=>{let n=r.dataset.mcTry;a(),t.onSelectMode?.(n)})});let f=r=>{r.key==="Escape"&&!e.hidden&&(r.preventDefault(),a())};return document.addEventListener("keydown",f),{element:e,open:d,close:a,destroy(){a(),document.removeEventListener("keydown",f),e.remove()}}}function C(t){w();let l=typeof t.container=="string"?document.querySelector(t.container):t.container;if(!l)throw new Error("SimulationTuner container not found");let m={manifold:{code:"01",label:"Loss Manifold",meta:"\u2207L(\u03B8)",...t.labels?.manifold},dag:{code:"02",label:"Staged DAG",meta:"Graph",...t.labels?.dag},ensemble:{code:"03",label:"Consensus Ring",meta:"IEEE",...t.labels?.ensemble}},c=t.includeExplainer!==!1?L({...t.explainerOptions,onSelectMode:o=>{t.instance.setMode(o),v(o),t.explainerOptions?.onSelectMode?.(o)}}):null,e=document.createElement("div");e.className="mc-tuner",e.setAttribute("data-manifold-ignore","");let u=["manifold","dag","ensemble"].map(o=>{let i=m[o];return`<button type="button" role="menuitemradio" class="mc-opt" data-mc-mode="${o}">
        <span><code>${i.code}</code><strong>${i.label}</strong></span>
        <span class="mc-opt-meta">${i.meta}</span>
      </button>`}).join(""),p=c?`<div class="mc-div" role="separator"></div>
       <button type="button" role="menuitem" class="mc-opt" data-mc-teach>
         <span><code>?</code><strong>How It Works</strong></span>
         <span class="mc-opt-meta">Guide \u2192</span>
       </button>`:"";e.innerHTML=`<button type="button" class="mc-trigger" aria-expanded="false" title="Switch simulation mode">
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <line x1="2" y1="4.5" x2="14" y2="4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        <circle cx="5.5" cy="4.5" r="1.8" fill="var(--mc-card)" stroke="var(--mc-accent)" stroke-width="1.4" />
        <line x1="2" y1="11.5" x2="14" y2="11.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        <circle cx="10.5" cy="11.5" r="1.8" fill="var(--mc-card)" stroke="var(--mc-primary)" stroke-width="1.4" />
      </svg>
      <span class="mc-code">01</span>
      <span class="mc-slip">\xB7 Loss Manifold</span>
    </button>
    <div class="mc-popover" role="menu">
      <div class="mc-pop-head">Simulation Mode</div>
      ${u}
      ${p}
    </div>`,window.getComputedStyle(l).position==="static"&&(l.style.position="relative"),l.appendChild(e);let d=e.querySelector(".mc-trigger"),a=e.querySelector(".mc-code"),f=e.querySelector(".mc-slip"),r=Array.from(e.querySelectorAll("[data-mc-mode]"));function n(){e.classList.remove("open"),d.setAttribute("aria-expanded","false")}function v(o){let i=m[o]||m.manifold;a.textContent=i.code,f.textContent="\xB7 "+i.label,r.forEach(s=>{let h=s.dataset.mcMode===o;s.classList.toggle("active",h),s.setAttribute("aria-checked",String(h))})}v(t.instance.getMode());let g,x;t.peekOnFirstVisit!==!1&&(g=setTimeout(()=>{e.classList.contains("open")||(e.classList.add("peeking"),x=setTimeout(()=>e.classList.remove("peeking"),2600))},900)),d.addEventListener("click",o=>{o.stopPropagation(),clearTimeout(g),clearTimeout(x),e.classList.remove("peeking");let i=!e.classList.contains("open");e.classList.toggle("open",i),d.setAttribute("aria-expanded",String(i))}),r.forEach(o=>{o.addEventListener("click",i=>{i.stopPropagation();let s=o.dataset.mcMode;t.instance.setMode(s),v(s),n()})}),e.querySelector("[data-mc-teach]")?.addEventListener("click",o=>{o.stopPropagation(),n(),c?.open()});let y=o=>{e.classList.contains("open")&&!e.contains(o.target)&&n()},k=o=>{o.key==="Escape"&&e.classList.contains("open")&&n()};return document.addEventListener("click",y),document.addEventListener("keydown",k),{element:e,explainer:c,sync:v,destroy(){clearTimeout(g),clearTimeout(x),document.removeEventListener("click",y),document.removeEventListener("keydown",k),c?.destroy(),e.remove()}}}export{E as DEFAULT_EXPLAINER_CARDS,w as ensureExplainerStyles,L as mountSimulationExplainer,C as mountSimulationTuner,M as renderTopologyDiagramSvg};
