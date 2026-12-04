import type { ReactElement } from "react";
import { type ChangeKind, type Hue, type Weight } from "./grammar.js";
export interface GlyphProps {
    /** A change kind: + − ~ →. */
    change?: ChangeKind;
    /** Any single character, e.g. "λ". Give it a `title`. */
    char?: string;
    /** Colours the glyph {hue}-ink. Default ink. */
    hue?: Hue;
    color?: string;
    /** Default "text". Underline is for words, so it falls back to "text". */
    weight?: Weight;
    /** Shorthand for weight "fill". */
    boxed?: boolean;
    size?: "md" | "lg";
    /** Spoken name; required for `char` glyphs. */
    title?: string;
    className?: string;
}
/** One text character used as a symbol, bold in a fixed-width cell. */
export declare function Glyph({ change, char, hue, color, weight, boxed, size, title, className }: GlyphProps): ReactElement;
//# sourceMappingURL=Glyph.d.ts.map