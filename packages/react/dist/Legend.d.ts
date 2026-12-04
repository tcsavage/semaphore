import type { ReactElement, ReactNode } from "react";
import { type CategorySymbol, type EncodeOptions, type Hue, type Pattern } from "./grammar.js";
export interface LegendItem {
    label: string;
    hue?: Hue;
    pattern?: Pattern;
    symbol?: CategorySymbol;
    glyph?: string;
    /** Render in ink, don't encode. */
    neutral?: boolean;
    /** Right-aligned mono value, e.g. a total. */
    value?: ReactNode;
}
export interface LegendProps extends EncodeOptions {
    /** In canonical order. Items without a hue are encoded by position. */
    items: LegendItem[];
    vertical?: boolean;
    /** A legend of a non-colour dimension (symbols, glyphs). */
    neutral?: boolean;
    className?: string;
}
/** A row (or column) of category keys, each a Mark and a label. */
export declare function Legend({ items, vertical, neutral, className, ...opts }: LegendProps): ReactElement;
//# sourceMappingURL=Legend.d.ts.map