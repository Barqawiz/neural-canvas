export type ManifoldMode = 'manifold' | 'dag' | 'ensemble';
export type ManifoldTheme = 'auto' | 'paper' | 'lab' | 'light' | 'dark';
export type RGBTuple = [number, number, number];
export type ColorInput = RGBTuple | string;
export interface ManifoldColors {
    primary?: ColorInput;
    accent?: ColorInput;
    line?: ColorInput;
}
export interface ManifoldCoreOptions {
    mode?: ManifoldMode;
    theme?: ManifoldTheme;
    colors?: ManifoldColors;
    protectSelectors?: string | string[] | false;
    protectStrength?: number;
    protectPadding?: number;
    protectMaxWidthRatio?: number;
    interactive?: boolean;
    ignoreClickSelector?: string;
    speed?: number;
    contourOpacity?: number;
    reducedMotion?: 'auto' | boolean;
    container?: HTMLElement | null;
    storageKey?: string | false;
    allowedModes?: readonly ManifoldMode[];
    onModeChange?: (mode: ManifoldMode) => void;
}
export interface TextShieldBounds {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    pad: number;
}
export interface ManifoldCoreInstance {
    readonly canvas: HTMLCanvasElement;
    readonly container: HTMLElement;
    getMode(): ManifoldMode;
    setMode(nextMode: ManifoldMode): void;
    setCoreOptions(next: Partial<ManifoldCoreOptions>): void;
    getTextShieldBounds(): TextShieldBounds | null;
    pulse(x?: number, y?: number): void;
    resize(): void;
    destroy(): void;
}
export declare const VALID_MODES: readonly ManifoldMode[];
export declare function parseColor(input: ColorInput | undefined, fallback: RGBTuple): RGBTuple;
export declare function createManifoldCore(target: HTMLCanvasElement | HTMLElement | string, initial?: ManifoldCoreOptions): ManifoldCoreInstance;
