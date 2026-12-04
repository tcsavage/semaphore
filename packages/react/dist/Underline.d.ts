import type { ReactElement, ReactNode } from "react";
import { type Hue, type UnderlineStyle } from "./grammar.js";
export interface UnderlineProps {
    children?: ReactNode;
    /** Position in a fixed, canonical registry of identities; encoded with `encodeUnderline`. */
    index?: number;
    /** Or an explicit hue (+ style). */
    hue?: Hue;
    style?: UnderlineStyle;
    hues?: 6 | 8;
    title?: string;
    className?: string;
}
/** A word or name carrying a colour identity through a thick coloured underline. Never on links. */
export declare function Underline({ children, index, hue, style, hues, title, className }: UnderlineProps): ReactElement;
//# sourceMappingURL=Underline.d.ts.map