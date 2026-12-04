import type { ReactElement } from "react";
import type { CategorySymbol, Hue, Pattern } from "./grammar.js";
export interface MarkProps {
    hue?: Hue;
    pattern?: Pattern;
    symbol?: CategorySymbol;
    /** A text character, e.g. "λ". */
    glyph?: string;
    size?: number;
    /** Required when the mark has no text label beside it. */
    title?: string;
    className?: string;
}
/** The swatch for one category: hue × pattern, a hue-coloured symbol, or a glyph. */
export declare function Mark({ hue, pattern, symbol, glyph, size, title, className }: MarkProps): ReactElement | null;
//# sourceMappingURL=Mark.d.ts.map