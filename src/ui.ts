import { VALID_MODES, type ManifoldMode } from './core';

export type ModesInput = ManifoldMode[] | Partial<Record<ManifoldMode, boolean>>;

export interface ModeItemConfig {
  code?: string;
  label?: string;
  meta?: string;
  tag?: string;
  descriptionHtml?: string;
  linkLabel?: string;
  linkUrl?: string | false;
}

export interface HowToConfig {
  menuLabel?: string;
  menuMeta?: string;
  kicker?: string;
  title?: string;
  repoLabel?: string;
  repoUrl?: string | false;
}

export interface HeaderUIOptions {
  host: HTMLElement;
  mountTarget?: HTMLElement | string | null;
  tunerClassName?: string;
  getMode: () => ManifoldMode;
  onSelectMode: (mode: ManifoldMode) => void;
  enabledModes: ManifoldMode[];
  showSettings: boolean;
  showHowTo: boolean;
  peekOnLoad: boolean;
  modeConfig?: Partial<Record<ManifoldMode, ModeItemConfig>>;
  howToConfig?: HowToConfig;
}

export interface HeaderUIController {
  sync(activeMode: ManifoldMode): void;
  update(next: Omit<HeaderUIOptions, 'host' | 'getMode' | 'onSelectMode'>): void;
  openHowTo(): void;
  closeHowTo(): void;
  destroy(): void;
}

export const DEFAULT_MODE_CONFIG: Record<ManifoldMode, Required<Omit<ModeItemConfig, 'linkLabel' | 'linkUrl'>> & { linkLabel?: string; linkUrl?: string }> = {
  manifold: {
    code: '01',
    label: 'Loss Manifold',
    meta: '∇L(θ)',
    tag: '-∇L(θ)',
    descriptionHtml:
      'Shows how a machine learning model learns during training. The nested rings work like elevation lines on a map: <strong>outer rings represent high error and the inner ring marks the minimum loss L(θ)</strong>. Moving dots step downhill into that lowest-error valley, and moving your mouse moves that target valley across the page.'
  },
  dag: {
    code: '02',
    label: 'Multi-Agent DAG',
    meta: 'Graph',
    tag: 'Graph',
    descriptionHtml:
      'Models a <strong>Directed Acyclic Graph (DAG)</strong> pipeline where tasks move forward in stages with zero infinite loops. Signals pass left-to-right from input and retrieval (RAG) to parallel specialist agents, evaluation guardrails, and final output.',
    linkLabel: 'IntelliNode Flows ↗',
    linkUrl: 'https://www.intellinode.ai/docs/python/flows/get-started'
  },
  ensemble: {
    code: '03',
    label: '6-Agent Ring',
    meta: 'IEEE',
    tag: 'IEEE',
    descriptionHtml:
      'Represents a collaborative <strong>6-agent consensus architecture</strong> from peer-reviewed clinical AI research. Six specialist agent clusters surround a central governance hub, cross-checking signals around the ring and reporting to the hub to verify predictions.',
    linkLabel: 'IEEE CIBCB Paper ↗',
    linkUrl: 'https://ieeexplore.ieee.org/document/11177136'
  }
};

export const DEFAULT_REPO_URL = 'https://github.com/Barqawiz/neural-canvas';
export const DEFAULT_REPO_LABEL = 'Animation module · github.com/Barqawiz/neural-canvas ↗';

/**
 * Normalizes the enabled modes config and strictly guarantees at least 1 visible mode.
 */
export function resolveEnabledModes(
  input?: ModesInput,
  fallbackMode: ManifoldMode = 'manifold'
): ManifoldMode[] {
  let list: ManifoldMode[];
  if (!input) {
    list = [...VALID_MODES];
  } else if (Array.isArray(input)) {
    list = VALID_MODES.filter(m => input.includes(m));
  } else {
    list = VALID_MODES.filter(m => input[m] !== false);
  }
  if (!list.length) {
    list = [VALID_MODES.includes(fallbackMode) ? fallbackMode : 'manifold'];
  }
  return list;
}

export function renderTopologyDiagramSvg(mode: ManifoldMode): string {
  if (mode === 'manifold') {
    return `<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
      <ellipse cx="132" cy="58" rx="72" ry="41" fill="none" stroke="var(--mc-line)" stroke-width="1.3" />
      <ellipse cx="135" cy="58" rx="51" ry="29" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.4" stroke-width="1.4" />
      <ellipse cx="138" cy="58" rx="31" ry="17.5" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.75" stroke-width="1.5" />
      <ellipse cx="140" cy="58" rx="13" ry="7.5" fill="none" stroke="var(--mc-accent)" stroke-width="1.7" />
      <circle cx="140" cy="58" r="3.4" fill="var(--mc-accent)" />
      <path d="M 28 25 C 62 31, 94 48, 135 57" fill="none" stroke="var(--mc-primary)" stroke-width="1.8" class="mc-flow" />
      <circle cx="28" cy="25" r="3.4" fill="var(--mc-primary)" />
      <text x="12" y="16" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">High error</text>
      <text x="114" y="114" fill="var(--mc-ink)" font-size="10.5" font-family="var(--mc-mono)">Min L(θ)</text>
    </svg>`;
  }
  if (mode === 'dag') {
    return `<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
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
      <text x="68" y="114" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">Agents</text>
      <text x="133" y="114" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">Eval</text>
      <text x="180" y="114" fill="var(--mc-ink)" font-size="10.5" font-family="var(--mc-mono)">Out</text>
    </svg>`;
  }
  return `<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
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
  </svg>`;
}

const STYLE_ID = 'neural-canvas-ui-styles';

export function ensureUIStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
:root {
  --mc-bg: var(--bg, #F4F2EC);
  --mc-card: var(--card, #FAF9F5);
  --mc-ink: var(--ink, #181715);
  --mc-soft: var(--ink-soft, #4F4D46);
  --mc-muted: var(--ink-muted, #7C786F);
  --mc-line: var(--line, #E0DDD4);
  --mc-line-strong: var(--line-strong, #C9C4B8);
  --mc-primary: var(--accent-primary, #1E436E);
  --mc-primary-soft: var(--accent-primary-soft, rgba(30, 67, 110, 0.09));
  --mc-accent: var(--accent-terra, #C2410C);
  --mc-glass: var(--sim-glass, rgba(250, 249, 245, 0.84));
  --mc-heading: var(--heading, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
  --mc-body: var(--body, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
  --mc-mono: var(--mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);
}
html[data-surface="lab"], html[data-theme="dark"], html.dark {
  --mc-bg: var(--bg, #121211);
  --mc-card: var(--card, #1A1A18);
  --mc-ink: var(--ink, #F2EFE9);
  --mc-soft: var(--ink-soft, #B5B0A6);
  --mc-muted: var(--ink-muted, #7D7970);
  --mc-line: var(--line, #2C2B28);
  --mc-line-strong: var(--line-strong, #3E3C37);
  --mc-primary: var(--accent-primary, #7CA8D8);
  --mc-primary-soft: var(--accent-primary-soft, rgba(124, 168, 216, 0.14));
  --mc-accent: var(--accent-terra, #E87246);
  --mc-glass: var(--sim-glass, rgba(26, 26, 24, 0.84));
}
.mc-tuner { position: absolute; top: 16px; right: 16px; z-index: 35; font-family: var(--mc-body); }
.mc-tuner[hidden] { display: none !important; }
.mc-trigger {
  display: inline-flex; align-items: center; gap: 5px; height: 28px; padding: 0 10px;
  border-radius: 999px; border: 1px solid var(--mc-line); background: var(--mc-glass);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  color: var(--mc-soft); font-family: var(--mc-mono); font-size: 10.5px; font-weight: 500;
  cursor: pointer; box-shadow: 0 4px 14px rgba(24, 23, 21, 0.05);
  transition: border-color 0.22s ease, color 0.22s ease, box-shadow 0.22s ease;
}
.mc-trigger:hover, .mc-tuner.open .mc-trigger, .mc-tuner.peeking .mc-trigger {
  border-color: var(--mc-primary); color: var(--mc-ink); box-shadow: 0 6px 18px rgba(30, 67, 110, 0.10);
}
.mc-gear { flex-shrink: 0; transition: transform 0.32s ease; }
.mc-tuner.open .mc-gear { transform: rotate(90deg); }
.mc-code { color: var(--mc-primary); font-weight: 500; }
.mc-slip {
  display: inline-block; max-width: 0; opacity: 0; overflow: hidden; white-space: nowrap;
  color: var(--mc-soft); transition: max-width 0.5s ease, opacity 0.32s ease;
}
.mc-tuner.open .mc-slip { max-width: 0 !important; opacity: 0 !important; transition: max-width 0.16s ease, opacity 0.1s ease; }
.mc-tuner.peeking .mc-slip { max-width: 150px; opacity: 1; }
@media (hover: hover) {
  .mc-tuner:not(.open) .mc-trigger:hover .mc-slip { max-width: 150px; opacity: 1; }
}
.mc-popover {
  position: absolute; top: calc(100% + 7px); right: 0; width: 224px; padding: 6px;
  border-radius: 12px; background: var(--mc-card); border: 1px solid var(--mc-line-strong);
  box-shadow: 0 18px 42px rgba(20, 22, 28, 0.16); opacity: 0; visibility: hidden; pointer-events: none;
  transform: translateY(-6px) scale(0.96); transform-origin: top right;
  transition: opacity 0.2s ease, transform 0.22s ease, visibility 0s linear 0.2s;
}
.mc-tuner.open .mc-popover {
  opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0) scale(1);
  transition: opacity 0.2s ease, transform 0.22s ease, visibility 0s;
}
.mc-pop-head { font-family: var(--mc-mono); font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.07em; color: var(--mc-muted); padding: 5px 9px 6px; }
.mc-opt, .mc-howto-btn {
  width: 100%; border: none; background: transparent; color: var(--mc-ink); font-family: var(--mc-body);
  padding: 8px 9px; border-radius: 8px; display: flex; align-items: center; justify-content: space-between;
  gap: 8px; cursor: pointer; transition: background 0.16s ease; text-align: left;
}
.mc-opt:hover, .mc-howto-btn:hover { background: var(--mc-bg); }
.mc-opt.active { background: var(--mc-primary-soft); }
.mc-opt-left { display: inline-flex; align-items: center; gap: 7px; }
.mc-opt-left code { font-family: var(--mc-mono); font-size: 10.5px; color: var(--mc-primary); }
.mc-opt-left strong { font-size: 13px; font-weight: 600; }
.mc-howto-btn .mc-opt-left code {
  display: inline-flex; align-items: center; justify-content: center;
  width: 16px; height: 16px; border-radius: 50%; background: var(--mc-primary-soft);
  color: var(--mc-accent); font-weight: 600;
}
.mc-opt-meta { font-family: var(--mc-mono); font-size: 10px; color: var(--mc-muted); }
.mc-div { height: 1px; background: var(--mc-line); margin: 5px 6px; }
.mc-backdrop {
  position: fixed; inset: 0; z-index: 9100; background: rgba(16, 16, 15, 0.52);
  backdrop-filter: blur(7px); -webkit-backdrop-filter: blur(7px);
  display: flex; align-items: center; justify-content: center; padding: 20px; font-family: var(--mc-body);
}
.mc-backdrop[hidden] { display: none !important; }
.mc-modal {
  width: 100%; max-width: 950px; max-height: 88vh; overflow-y: auto;
  background: var(--mc-card); color: var(--mc-ink); border: 1px solid var(--mc-line-strong);
  border-radius: 16px; box-shadow: 0 28px 72px rgba(0, 0, 0, 0.28); padding: 24px 26px 18px;
}
.mc-modal[data-cols="1"] { max-width: 440px; }
.mc-modal[data-cols="2"] { max-width: 680px; }
.mc-head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;
  padding-bottom: 16px; margin-bottom: 18px; border-bottom: 1px solid var(--mc-line);
}
.mc-kicker {
  display: block; font-family: var(--mc-mono); font-size: 10.5px; text-transform: uppercase;
  letter-spacing: 0.08em; color: var(--mc-accent); margin-bottom: 3px;
}
.mc-head h3 { margin: 0; font-family: var(--mc-heading); font-size: 22px; font-weight: 600; letter-spacing: -0.02em; }
.mc-close {
  font-family: var(--mc-mono); font-size: 10.5px; padding: 5px 10px; border-radius: 7px;
  border: 1px solid var(--mc-line); background: var(--mc-bg); color: var(--mc-soft); cursor: pointer; flex-shrink: 0;
}
.mc-close-touch { display: none; }
@media (pointer: coarse), (max-width: 680px) {
  .mc-trigger { height: 30px; padding: 0 11px; }
  .mc-opt, .mc-howto-btn { padding: 10px 10px; }
  .mc-close { padding: 6px 11px; }
  .mc-close-esc { display: none; }
  .mc-close-touch { display: inline; }
  .mc-repo-link { font-size: 10.5px; }
}
.mc-close:hover { border-color: var(--mc-primary); color: var(--mc-ink); }
.mc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; align-items: stretch; }
.mc-modal[data-cols="1"] .mc-grid { grid-template-columns: 1fr; }
.mc-modal[data-cols="2"] .mc-grid { grid-template-columns: repeat(2, 1fr); }
@media (max-width: 860px) {
  .mc-grid, .mc-modal[data-cols="2"] .mc-grid { grid-template-columns: 1fr; }
  .mc-modal { padding: 18px 16px 16px; }
}
.mc-card {
  background: var(--mc-bg); border: 1px solid var(--mc-line); border-radius: 12px; padding: 16px;
  display: flex; flex-direction: column; justify-content: space-between; gap: 14px;
}
.mc-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
.mc-card-top code { font-family: var(--mc-mono); font-size: 11px; color: var(--mc-primary); margin-right: 4px; }
.mc-card-top strong { font-family: var(--mc-heading); font-size: 16px; font-weight: 600; }
.mc-tag { font-family: var(--mc-mono); font-size: 10.5px; color: var(--mc-muted); }
.mc-svg {
  width: 100%; height: auto; display: block; background: var(--mc-card);
  border: 1px solid var(--mc-line); border-radius: 8px; padding: 6px; margin-bottom: 12px;
}
@keyframes mcDash { from { stroke-dashoffset: 28; } to { stroke-dashoffset: 0; } }
.mc-flow { stroke-dasharray: 4 3; animation: mcDash 1.6s linear infinite; }
.mc-card p { margin: 0; font-size: 13.5px; line-height: 1.54; color: var(--mc-soft); }
.mc-card p strong { color: var(--mc-ink); font-weight: 600; }
.mc-actions {
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
  gap: 10px; padding-top: 10px; border-top: 1px solid var(--mc-line);
}
.mc-link { font-family: var(--mc-mono); font-size: 11.5px; color: var(--mc-primary); text-decoration: none; }
.mc-link:hover { text-decoration: underline; }
.mc-try {
  font-family: var(--mc-mono); font-size: 11px; font-weight: 500; padding: 4px 10px;
  border-radius: 999px; border: 1px solid var(--mc-line-strong); background: var(--mc-card);
  color: var(--mc-ink); cursor: pointer; margin-left: auto;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}
.mc-try:hover { background: var(--mc-primary); border-color: var(--mc-primary); color: #FFFFFF; }
html[data-surface="lab"] .mc-try:hover, html[data-theme="dark"] .mc-try:hover, html.dark .mc-try:hover { color: #141413; }
.mc-foot {
  margin-top: 14px; padding-top: 11px; border-top: 1px solid var(--mc-line);
  display: flex; align-items: center; justify-content: flex-end;
}
.mc-repo-link {
  font-family: var(--mc-mono); font-size: 11px; color: var(--mc-muted);
  text-decoration: none; transition: color 0.18s ease;
}
.mc-repo-link:hover { color: var(--mc-soft); text-decoration: underline; }
`;
  document.head.appendChild(style);
}

function getMergedModeInfo(
  mode: ManifoldMode,
  overrides?: Partial<Record<ManifoldMode, ModeItemConfig>>
) {
  const base = DEFAULT_MODE_CONFIG[mode];
  const ov = overrides?.[mode] || {};
  return {
    code: ov.code ?? base.code,
    label: ov.label ?? base.label,
    meta: ov.meta ?? base.meta,
    tag: ov.tag ?? base.tag,
    descriptionHtml: ov.descriptionHtml ?? base.descriptionHtml,
    linkLabel: ov.linkLabel ?? base.linkLabel,
    linkUrl: ov.linkUrl === false ? undefined : (ov.linkUrl ?? base.linkUrl)
  };
}

export function mountHeaderUI(initial: HeaderUIOptions): HeaderUIController {
  ensureUIStyles();
  let cfg = { ...initial };

  const resolveMount = (): HTMLElement => {
    if (cfg.mountTarget) {
      const m =
        typeof cfg.mountTarget === 'string'
          ? initial.host.querySelector<HTMLElement>(cfg.mountTarget) ||
            document.querySelector<HTMLElement>(cfg.mountTarget)
          : cfg.mountTarget;
      if (m) return m;
    }
    return initial.host;
  };

  const tuner = document.createElement('div');
  tuner.setAttribute('data-manifold-ignore', '');

  const backdrop = document.createElement('div');
  backdrop.className = 'mc-backdrop';
  backdrop.hidden = true;
  document.body.appendChild(backdrop);

  let peekA: ReturnType<typeof setTimeout> | undefined;
  let peekB: ReturnType<typeof setTimeout> | undefined;

  function closeTuner(): void {
    tuner.classList.remove('open');
    const trig = tuner.querySelector<HTMLButtonElement>('.mc-trigger');
    if (trig) trig.setAttribute('aria-expanded', 'false');
  }

  function openHowTo(): void {
    if (!cfg.showHowTo) return;
    closeTuner();
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    backdrop.querySelector<HTMLButtonElement>('[data-mc-close]')?.focus();
  }

  function closeHowTo(): void {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function renderDOM(): void {
    const mountEl = resolveMount();
    if (getComputedStyle(mountEl).position === 'static') {
      mountEl.style.position = 'relative';
    }
    if (tuner.parentNode !== mountEl) {
      mountEl.insertBefore(tuner, mountEl.firstChild);
    }

    tuner.className = cfg.tunerClassName ? `mc-tuner ${cfg.tunerClassName}` : 'mc-tuner';
    tuner.hidden = !cfg.showSettings;

    const active = cfg.getMode();
    const activeInfo = getMergedModeInfo(active, cfg.modeConfig);
    const howTo = cfg.howToConfig || {};

    const optsHtml = cfg.enabledModes
      .map(m => {
        const info = getMergedModeInfo(m, cfg.modeConfig);
        const isAct = m === active;
        return `<button type="button" role="menuitemradio" class="mc-opt${isAct ? ' active' : ''}" data-mc-mode="${m}" aria-checked="${isAct}">
          <span class="mc-opt-left"><code>${info.code}</code><strong>${info.label}</strong></span>
          <span class="mc-opt-meta">${info.meta}</span>
        </button>`;
      })
      .join('');

    const howToBtnHtml = cfg.showHowTo
      ? `<div class="mc-div" role="separator"></div>
         <button type="button" role="menuitem" class="mc-howto-btn" data-mc-open-howto>
           <span class="mc-opt-left"><code>?</code><strong>${howTo.menuLabel || 'How It Works'}</strong></span>
           <span class="mc-opt-meta">${howTo.menuMeta || 'Guide →'}</span>
         </button>`
      : '';

    tuner.innerHTML = `<button type="button" class="mc-trigger" aria-expanded="false" title="Switch simulation mode">
        <svg class="mc-gear" width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <line x1="2" y1="4.5" x2="14" y2="4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="5.5" cy="4.5" r="1.8" fill="var(--mc-card)" stroke="var(--mc-accent)" stroke-width="1.4" />
          <line x1="2" y1="11.5" x2="14" y2="11.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="10.5" cy="11.5" r="1.8" fill="var(--mc-card)" stroke="var(--mc-primary)" stroke-width="1.4" />
        </svg>
        <span class="mc-code">${activeInfo.code}</span>
        <span class="mc-slip">· ${activeInfo.label}</span>
      </button>
      <div class="mc-popover" role="menu" aria-label="Simulation settings">
        <div class="mc-pop-head">Simulation Mode</div>
        ${optsHtml}
        ${howToBtnHtml}
      </div>`;

    const trig = tuner.querySelector<HTMLButtonElement>('.mc-trigger');
    trig?.addEventListener('click', e => {
      e.stopPropagation();
      clearTimeout(peekA);
      clearTimeout(peekB);
      tuner.classList.remove('peeking');
      // If only 1 mode is enabled and How-To is disabled, nothing to expand
      if (cfg.enabledModes.length <= 1 && !cfg.showHowTo) return;
      const nextOpen = !tuner.classList.contains('open');
      tuner.classList.toggle('open', nextOpen);
      trig.setAttribute('aria-expanded', String(nextOpen));
    });

    tuner.querySelectorAll<HTMLButtonElement>('[data-mc-mode]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const m = btn.dataset.mcMode as ManifoldMode;
        cfg.onSelectMode(m);
        closeTuner();
      });
    });

    tuner.querySelector<HTMLButtonElement>('[data-mc-open-howto]')?.addEventListener('click', e => {
      e.stopPropagation();
      openHowTo();
    });

    // Render How-To Modal matching enabled modes + small gray repo footer link
    if (!cfg.showHowTo) {
      closeHowTo();
      backdrop.innerHTML = '';
      return;
    }

    const modalTitle = howTo.title || 'How the Hero Simulations Work';
    const modalKicker = howTo.kicker || 'Data Science & Multi-Agent Concepts';
    const repoUrl = howTo.repoUrl === false ? '' : (howTo.repoUrl || DEFAULT_REPO_URL);
    const repoLabel = howTo.repoLabel || DEFAULT_REPO_LABEL;

    const cardsHtml = cfg.enabledModes
      .map(m => {
        const info = getMergedModeInfo(m, cfg.modeConfig);
        const extHtml =
          info.linkUrl && info.linkLabel
            ? `<a class="mc-link" href="${info.linkUrl}" target="_blank" rel="noopener">${info.linkLabel}</a>`
            : '';
        return `<article class="mc-card">
          <div>
            <div class="mc-card-top">
              <span><code>${info.code}</code> <strong>${info.label}</strong></span>
              <span class="mc-tag">${info.tag}</span>
            </div>
            ${renderTopologyDiagramSvg(m)}
            <p>${info.descriptionHtml}</p>
          </div>
          <div class="mc-actions">
            ${extHtml}
            <button type="button" class="mc-try" data-mc-try="${m}">Preview ${info.code} →</button>
          </div>
        </article>`;
      })
      .join('');

    const footerHtml = repoUrl
      ? `<div class="mc-foot">
           <a class="mc-repo-link" href="${repoUrl}" target="_blank" rel="noopener">${repoLabel}</a>
         </div>`
      : '';

    backdrop.innerHTML = `<div class="mc-modal" data-cols="${cfg.enabledModes.length}" role="dialog" aria-modal="true" aria-label="${modalTitle}">
        <div class="mc-head">
          <div>
            <span class="mc-kicker">${modalKicker}</span>
            <h3>${modalTitle}</h3>
          </div>
          <button type="button" class="mc-close" data-mc-close aria-label="Close guide"><span class="mc-close-esc">ESC</span><span class="mc-close-touch">Close</span></button>
        </div>
        <div class="mc-grid">${cardsHtml}</div>
        ${footerHtml}
      </div>`;

    backdrop.querySelector<HTMLButtonElement>('[data-mc-close]')?.addEventListener('click', closeHowTo);
    backdrop.querySelectorAll<HTMLButtonElement>('[data-mc-try]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = btn.dataset.mcTry as ManifoldMode;
        closeHowTo();
        cfg.onSelectMode(m);
      });
    });
  }

  renderDOM();

  if (cfg.showSettings && cfg.peekOnLoad) {
    peekA = setTimeout(() => {
      if (!tuner.classList.contains('open')) {
        tuner.classList.add('peeking');
        peekB = setTimeout(() => tuner.classList.remove('peeking'), 2800);
      }
    }, 950);
  }

  const onBackdropClick = (e: MouseEvent): void => {
    if (e.target === backdrop) closeHowTo();
  };
  const onDocClick = (e: MouseEvent): void => {
    if (tuner.classList.contains('open') && !tuner.contains(e.target as Node)) closeTuner();
  };
  const onDocKey = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') {
      if (!backdrop.hidden) {
        e.preventDefault();
        closeHowTo();
      } else if (tuner.classList.contains('open')) {
        closeTuner();
      }
    }
  };

  backdrop.addEventListener('click', onBackdropClick);
  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onDocKey);

  return {
    sync(activeMode: ManifoldMode) {
      const info = getMergedModeInfo(activeMode, cfg.modeConfig);
      const codeEl = tuner.querySelector<HTMLElement>('.mc-code');
      const slipEl = tuner.querySelector<HTMLElement>('.mc-slip');
      if (codeEl) codeEl.textContent = info.code;
      if (slipEl) slipEl.textContent = '· ' + info.label;
      tuner.querySelectorAll<HTMLButtonElement>('[data-mc-mode]').forEach(btn => {
        const isAct = btn.dataset.mcMode === activeMode;
        btn.classList.toggle('active', isAct);
        btn.setAttribute('aria-checked', String(isAct));
      });
    },
    update(next) {
      cfg = { ...cfg, ...next };
      renderDOM();
    },
    openHowTo,
    closeHowTo,
    destroy() {
      clearTimeout(peekA);
      clearTimeout(peekB);
      closeHowTo();
      backdrop.removeEventListener('click', onBackdropClick);
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onDocKey);
      tuner.remove();
      backdrop.remove();
    }
  };
}
