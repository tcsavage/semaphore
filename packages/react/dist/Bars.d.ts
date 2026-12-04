import type { ReactElement, ReactNode } from "react";
import { type EncodeOptions, type Hue, type Pattern } from "./grammar.js";
export interface BarDatum {
    label: string;
    value: number;
    /** Pre-formatted value. */
    display?: ReactNode;
    /** Pass the category's canonical encoding when the bars are sorted by value. */
    hue?: Hue;
    pattern?: Pattern;
}
export interface BarsProps extends EncodeOptions {
    data: BarDatum[];
    className?: string;
}
/** A horizontal bar list for categorical comparisons: hue first, then pattern. */
export declare function Bars({ data, className, ...opts }: BarsProps): ReactElement;
//# sourceMappingURL=Bars.d.ts.map