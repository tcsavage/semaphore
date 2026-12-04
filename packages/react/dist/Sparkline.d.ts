import type { ReactElement, ReactNode } from "react";
import type { Hue } from "./grammar.js";
export interface SparklineProps {
    /** Oldest first. */
    data: number[];
    /** The series' category. Default ink. */
    hue?: Hue;
    /** Used in the spoken summary. */
    label?: string;
    width?: number;
    height?: number;
    /** Fill under the line in {hue}-soft. */
    area?: boolean;
    /** A dashed line-strong reference. */
    baseline?: number;
    /** Fix the scale across sparklines that are compared. */
    min?: number;
    max?: number;
    showValue?: boolean;
    display?: ReactNode;
    className?: string;
}
/** The shape of a short series, with its last point marked. */
export declare function Sparkline({ data, hue, label, width, height, area, baseline, min, max, showValue, display, className, }: SparklineProps): ReactElement;
//# sourceMappingURL=Sparkline.d.ts.map