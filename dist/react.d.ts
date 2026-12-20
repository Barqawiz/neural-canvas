import { type CSSProperties, type ReactNode } from 'react';
import { type HowToConfig, type ManifoldInstance, type ManifoldMode, type ManifoldOptions, type ModeItemConfig, type ModesInput } from './index';
export interface ManifoldCanvasProps extends Omit<ManifoldOptions, 'container'> {
    className?: string;
    style?: CSSProperties;
    children?: ReactNode;
    onReady?: (instance: ManifoldInstance) => void;
}
export declare function ManifoldCanvas({ className, style, children, onReady, ...options }: ManifoldCanvasProps): import("react").JSX.Element;
export interface SimulationExplainerProps {
    open: boolean;
    onClose: () => void;
    onSelectMode?: (mode: ManifoldMode) => void;
    modes?: ModesInput;
    modeConfig?: Partial<Record<ManifoldMode, ModeItemConfig>>;
    howToConfig?: HowToConfig;
}
export declare function SimulationExplainer({ open, onClose, onSelectMode, modes, modeConfig, howToConfig }: SimulationExplainerProps): import("react").JSX.Element | null;
export type { ManifoldInstance, ManifoldMode, ManifoldOptions, ModeItemConfig, HowToConfig, ModesInput };
