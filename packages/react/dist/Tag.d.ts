import type { ReactElement, ReactNode } from "react";
import type { CategorySymbol, Hue, Weight } from "./grammar.js";
export interface TagProps {
    /** No hue gives a neutral tag for non-semantic labels such as versions. */
    hue?: Hue;
    symbol?: CategorySymbol;
    glyph?: string;
    /** Default "fill". */
    weight?: Weight;
    children?: ReactNode;
    className?: string;
}
/** A short label naming a category on a soft tint of its hue. */
export declare function Tag({ hue, symbol, glyph, weight, children, className }: TagProps): ReactElement;
//# sourceMappingURL=Tag.d.ts.map