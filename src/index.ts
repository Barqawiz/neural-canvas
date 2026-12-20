import {
  createManifoldCore,
  parseColor,
  VALID_MODES,
  type ColorInput,
  type ManifoldColors,
  type ManifoldCoreOptions,
  type ManifoldMode,
  type ManifoldTheme,
  type RGBTuple,
  type TextShieldBounds
} from './core';
import {
  DEFAULT_MODE_CONFIG,
  DEFAULT_REPO_LABEL,
  DEFAULT_REPO_URL,
  ensureUIStyles,
  mountHeaderUI,
  renderTopologyDiagramSvg,
  resolveEnabledModes,
  type HowToConfig,
  type ModeItemConfig,
  type ModesInput
} from './ui';

export type NeuralMode = ManifoldMode;
export type NeuralTheme = ManifoldTheme;
export type NeuralColors = ManifoldColors;

export interface NeuralCanvasOptions extends Omit<ManifoldCoreOptions, 'allowedModes'> {
  /**
   * Enabled topologies for the 01/02/03 switcher and How-To modal.
   * Accepts an array (e.g. ['manifold', 'dag']) or boolean map (e.g. { manifold: true, dag: true, ensemble: false }).
   * Enforces at least 1 visible mode automatically.
   */
  modes?: ModesInput;
  /** Show or remove the floating 01/02/03 settings button (default: true). */
  showSettings?: boolean;
  /** Show or remove the How-To button and modal popup (default: true). */
  showHowTo?: boolean;
  /** Peek the active mode label once on initial load when no saved preference exists (default: true). */
  peekOnLoad?: boolean;
  /** Optional element or selector inside which to mount the floating settings button. */
  settingsMount?: HTMLElement | string | null;
  /** Optional extra CSS class on the floating settings wrapper (e.g. 'sim-tuner'). */
  settingsClassName?: string;
  /** Optional per-mode overrides for code, label, tag, description, or link. */
  modeConfig?: Partial<Record<ManifoldMode, ModeItemConfig>>;
  /** Optional overrides for How-To menu label, modal title/kicker, and footer repo link. */
  howToConfig?: HowToConfig;
}

export type ManifoldOptions = NeuralCanvasOptions;

export interface NeuralCanvasInstance {
  readonly canvas: HTMLCanvasElement;
  readonly container: HTMLElement;
  getMode(): ManifoldMode;
  getEnabledModes(): ManifoldMode[];
  setMode(nextMode: ManifoldMode): void;
  setOptions(next: Partial<NeuralCanvasOptions>): void;
  openHowTo(): void;
  closeHowTo(): void;
  getTextShieldBounds(): TextShieldBounds | null;
  pulse(x?: number, y?: number): void;
  resize(): void;
  destroy(): void;
}

export type ManifoldInstance = NeuralCanvasInstance;

export function createNeuralCanvas(
  target: HTMLCanvasElement | HTMLElement | string,
  initial: NeuralCanvasOptions = {}
): NeuralCanvasInstance {
  let opts: NeuralCanvasOptions = {
    showSettings: true,
    showHowTo: true,
    peekOnLoad: true,
    ...initial
  };

  let enabledModes = resolveEnabledModes(opts.modes, opts.mode || 'manifold');

  let hasSavedPref = false;
  if (opts.storageKey && typeof window !== 'undefined') {
    try {
      const s = window.localStorage.getItem(opts.storageKey) as ManifoldMode | null;
      hasSavedPref = Boolean(s && enabledModes.includes(s));
    } catch {}
  }

  let ui: ReturnType<typeof mountHeaderUI> | null = null;

  const core = createManifoldCore(target, {
    ...opts,
    allowedModes: enabledModes,
    onModeChange: m => {
      ui?.sync(m);
      opts.onModeChange?.(m);
    }
  });

  const reduced =
    typeof opts.reducedMotion === 'boolean'
      ? opts.reducedMotion
      : typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  ui = mountHeaderUI({
    host: core.container,
    mountTarget: opts.settingsMount,
    tunerClassName: opts.settingsClassName,
    getMode: () => core.getMode(),
    onSelectMode: m => core.setMode(m),
    enabledModes,
    showSettings: opts.showSettings !== false,
    showHowTo: opts.showHowTo !== false,
    peekOnLoad: opts.peekOnLoad !== false && !hasSavedPref && !reduced,
    modeConfig: opts.modeConfig,
    howToConfig: opts.howToConfig
  });

  return {
    canvas: core.canvas,
    container: core.container,
    getMode: () => core.getMode(),
    getEnabledModes: () => [...enabledModes],
    setMode(next: ManifoldMode) {
      core.setMode(next);
    },
    setOptions(next: Partial<NeuralCanvasOptions>) {
      const hasExplicitMode = next.mode !== undefined;
      opts = { ...opts, ...next };
      enabledModes = resolveEnabledModes(opts.modes, hasExplicitMode ? opts.mode : core.getMode());
      const { mode: _savedMode, ...coreOpts } = opts;
      core.setCoreOptions({
        ...coreOpts,
        ...(hasExplicitMode ? { mode: next.mode } : {}),
        allowedModes: enabledModes,
        onModeChange: m => {
          ui?.sync(m);
          opts.onModeChange?.(m);
        }
      });
      ui?.update({
        mountTarget: opts.settingsMount,
        tunerClassName: opts.settingsClassName,
        enabledModes,
        showSettings: opts.showSettings !== false,
        showHowTo: opts.showHowTo !== false,
        peekOnLoad: false,
        modeConfig: opts.modeConfig,
        howToConfig: opts.howToConfig
      });
    },
    openHowTo: () => ui?.openHowTo(),
    closeHowTo: () => ui?.closeHowTo(),
    getTextShieldBounds: () => core.getTextShieldBounds(),
    pulse: (x?: number, y?: number) => core.pulse(x, y),
    resize: () => core.resize(),
    destroy() {
      ui?.destroy();
      core.destroy();
    }
  };
}

export const createManifoldCanvas = createNeuralCanvas;
export const createNeuralCore = createManifoldCore;

export {
  createManifoldCore,
  parseColor,
  resolveEnabledModes,
  renderTopologyDiagramSvg,
  ensureUIStyles,
  VALID_MODES,
  DEFAULT_MODE_CONFIG,
  DEFAULT_REPO_URL,
  DEFAULT_REPO_LABEL
};

export type {
  ManifoldMode,
  ManifoldTheme,
  RGBTuple,
  ColorInput,
  ManifoldColors,
  ManifoldCoreOptions,
  TextShieldBounds,
  ModesInput,
  ModeItemConfig,
  HowToConfig
};

export default createNeuralCanvas;
