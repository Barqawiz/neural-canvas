import { type ManifoldMode } from './core';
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
export declare const DEFAULT_MODE_CONFIG: Record<ManifoldMode, Required<Omit<ModeItemConfig, 'linkLabel' | 'linkUrl'>> & {
    linkLabel?: string;
    linkUrl?: string;
}>;
export declare const DEFAULT_REPO_URL = "https://github.com/Barqawiz/manifold-canvas";
export declare const DEFAULT_REPO_LABEL = "Header animation module \u00B7 github.com/Barqawiz/manifold-canvas \u2197";
/**
 * Normalizes the enabled modes config and strictly guarantees at least 1 visible mode.
 */
export declare function resolveEnabledModes(input?: ModesInput, fallbackMode?: ManifoldMode): ManifoldMode[];
export declare function renderTopologyDiagramSvg(mode: ManifoldMode): string;
export declare function ensureUIStyles(): void;
export declare function mountHeaderUI(initial: HeaderUIOptions): HeaderUIController;
