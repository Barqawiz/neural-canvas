import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import {
  createNeuralCanvas,
  DEFAULT_MODE_CONFIG,
  DEFAULT_REPO_LABEL,
  DEFAULT_REPO_URL,
  ensureUIStyles,
  renderTopologyDiagramSvg,
  resolveEnabledModes,
  type HowToConfig,
  type ManifoldMode,
  type ModeItemConfig,
  type ModesInput,
  type NeuralCanvasInstance,
  type NeuralCanvasOptions
} from './index';

export interface NeuralCanvasProps extends Omit<NeuralCanvasOptions, 'container'> {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onReady?: (instance: NeuralCanvasInstance) => void;
}

export type ManifoldCanvasProps = NeuralCanvasProps;

function serializeOtherOptions(options: Omit<NeuralCanvasOptions, 'container'>): string {
  const { mode: _mode, ...rest } = options;
  try {
    return JSON.stringify(rest);
  } catch {
    return String(Date.now());
  }
}

export function NeuralCanvas({
  className,
  style,
  children,
  onReady,
  ...options
}: NeuralCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<NeuralCanvasInstance | null>(null);
  const otherOptionsKey = serializeOtherOptions(options);
  const prevModeRef = useRef<ManifoldMode | undefined>(options.mode);
  const prevOtherOptionsKeyRef = useRef<string>(otherOptionsKey);

  useEffect(() => {
    if (!hostRef.current) return;
    const inst = createNeuralCanvas(hostRef.current, options);
    instanceRef.current = inst;
    prevModeRef.current = options.mode;
    prevOtherOptionsKeyRef.current = otherOptionsKey;
    onReady?.(inst);
    return () => {
      inst.destroy();
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const inst = instanceRef.current;
    if (!inst) return;

    const modeChanged = options.mode !== prevModeRef.current;
    const otherChanged = otherOptionsKey !== prevOtherOptionsKeyRef.current;
    if (!modeChanged && !otherChanged) return;

    prevModeRef.current = options.mode;
    prevOtherOptionsKeyRef.current = otherOptionsKey;

    if (modeChanged) {
      inst.setOptions(options);
    } else {
      const { mode: _mode, ...otherOptions } = options;
      inst.setOptions(otherOptions);
    }
  }, [options.mode, otherOptionsKey]);

  return (
    <div
      ref={hostRef}
      className={className}
      style={{ position: 'relative', overflow: 'hidden', ...style }}
    >
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  );
}

export const ManifoldCanvas = NeuralCanvas;

export interface SimulationExplainerProps {
  open: boolean;
  onClose: () => void;
  onSelectMode?: (mode: ManifoldMode) => void;
  modes?: ModesInput;
  modeConfig?: Partial<Record<ManifoldMode, ModeItemConfig>>;
  howToConfig?: HowToConfig;
}

export function SimulationExplainer({
  open,
  onClose,
  onSelectMode,
  modes,
  modeConfig,
  howToConfig
}: SimulationExplainerProps) {
  useEffect(() => {
    ensureUIStyles();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const enabled = resolveEnabledModes(modes);
  const title = howToConfig?.title || 'How the Hero Simulations Work';
  const kicker = howToConfig?.kicker || 'Data Science & Multi-Agent Concepts';
  const repoUrl = howToConfig?.repoUrl === false ? '' : (howToConfig?.repoUrl || DEFAULT_REPO_URL);
  const repoLabel = howToConfig?.repoLabel || DEFAULT_REPO_LABEL;

  return (
    <div
      className="mc-backdrop"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="mc-modal"
        data-cols={enabled.length}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="mc-head">
          <div>
            <span className="mc-kicker">{kicker}</span>
            <h3>{title}</h3>
          </div>
          <button type="button" className="mc-close" onClick={onClose}>
            <span className="mc-close-esc">ESC</span>
            <span className="mc-close-touch">Close</span>
          </button>
        </div>
        <div className="mc-grid">
          {enabled.map(m => {
            const base = DEFAULT_MODE_CONFIG[m];
            const ov = modeConfig?.[m] || {};
            const code = ov.code ?? base.code;
            const label = ov.label ?? base.label;
            const tag = ov.tag ?? base.tag;
            const desc = ov.descriptionHtml ?? base.descriptionHtml;
            const linkLabel = ov.linkLabel ?? base.linkLabel;
            const linkUrl = ov.linkUrl === false ? undefined : (ov.linkUrl ?? base.linkUrl);

            return (
              <article className="mc-card" key={m}>
                <div>
                  <div className="mc-card-top">
                    <span>
                      <code>{code}</code> <strong>{label}</strong>
                    </span>
                    <span className="mc-tag">{tag}</span>
                  </div>
                  <div dangerouslySetInnerHTML={{ __html: renderTopologyDiagramSvg(m) }} />
                  <p dangerouslySetInnerHTML={{ __html: desc }} />
                </div>
                <div className="mc-actions">
                  {linkUrl && linkLabel ? (
                    <a className="mc-link" href={linkUrl} target="_blank" rel="noopener">
                      {linkLabel}
                    </a>
                  ) : null}
                  <button
                    type="button"
                    className="mc-try"
                    onClick={() => {
                      onClose();
                      onSelectMode?.(m);
                    }}
                  >
                    Preview {code} →
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        {repoUrl ? (
          <div className="mc-foot">
            <a className="mc-repo-link" href={repoUrl} target="_blank" rel="noopener">
              {repoLabel}
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export type { NeuralCanvasInstance, NeuralCanvasOptions, ManifoldMode, ModeItemConfig, HowToConfig, ModesInput };
