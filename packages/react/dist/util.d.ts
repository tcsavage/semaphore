import type { CSSProperties } from "react";
import { type Hue, type Weight } from "./grammar.js";
export type CSSVars = CSSProperties & Record<`--${string}`, string>;
export declare function cx(...names: Array<string | false | null | undefined>): string;
/** The --h / --h-soft / --h-ink / --h-edge variables the colour-weight classes read. */
export declare function hueVars(hue: Hue | null | undefined): CSSVars | undefined;
export declare function weightOf(w: Weight | undefined, fallback: Weight): Weight;
//# sourceMappingURL=util.d.ts.map