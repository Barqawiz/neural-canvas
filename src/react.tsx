import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import {
  createManifoldCanvas,
  DEFAULT_MODE_CONFIG,
  DEFAULT_REPO_LABEL,
  DEFAULT_REPO_URL,
  ensureUIStyles,
  renderTopologyDiagramSvg,
  resolveEnabledModes,
  type HowToConfig,
  type ManifoldInstance,
  type ManifoldMode,
  type ManifoldOptions,
  type ModeItemConfig,
  type ModesInput
} from './index';

export interface ManifoldCanvasProps extends Omit<ManifoldOptions, 'container'> {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onReady?: (instance: ManifoldInstance) => void;
}

export function ManifoldCanvas({
  className,
  style,
  children,
  onReady,
  ...options
}: ManifoldCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<ManifoldInstance | null>(null);

  useEffect(() => {
    if (!hostRef.current) return;
    const inst = createManifoldCanvas(hostRef.current, options);
    instanceRef.current = inst;
    onReady?.(inst);
    return () => {
      inst.destroy();
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    instanceRef.current?.setOptions(options);
  }, [
    options.mode,
    options.modes,
    options.showSettings,
    options.showHowTo,
    options.theme,
    options.colors,
    options.protectSelectors,
    options.protectStrength,
    options.protectPadding,
    options.protectMaxWidthRatio,
    options.interactive,
    options.speed,
    options.contourOpacity,
    options.reducedMotion,
    options.storageKey,
    options.modeConfig,
    options.howToConfig
  ]);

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
  const title = howToConfig?.title || 'How the Header Simulations Work';
  const kicker = howToConfig?.kicker || 'Mathematical Topologies';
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
            ESC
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

export type { ManifoldInstance, ManifoldMode, ManifoldOptions, ModeItemConfig, HowToConfig, ModesInput };
