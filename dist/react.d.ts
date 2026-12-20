import { type CSSProperties, type ReactNode } from 'react';
import { type HowToConfig, type ManifoldMode, type ModeItemConfig, type ModesInput, type NeuralCanvasInstance, type NeuralCanvasOptions } from './index';
export interface NeuralCanvasProps extends Omit<NeuralCanvasOptions, 'container'> {
    className?: string;
    style?: CSSProperties;
    children?: ReactNode;
    onReady?: (instance: NeuralCanvasInstance) => void;
}
export type ManifoldCanvasProps = NeuralCanvasProps;
export declare function NeuralCanvas({ className, style, children, onReady, ...options }: NeuralCanvasProps): import("react").JSX.Element;
export declare const ManifoldCanvas: typeof NeuralCanvas;
export interface SimulationExplainerProps {
    open: boolean;
    onClose: () => void;
    onSelectMode?: (mode: ManifoldMode) => void;
    modes?: ModesInput;
    modeConfig?: Partial<Record<ManifoldMode, ModeItemConfig>>;
    howToConfig?: HowToConfig;
}
export declare function SimulationExplainer({ open, onClose, onSelectMode, modes, modeConfig, howToConfig }: SimulationExplainerProps): import("react").JSX.Element | null;
export type { NeuralCanvasInstance, NeuralCanvasOptions, ManifoldMode, ModeItemConfig, HowToConfig, ModesInput };
