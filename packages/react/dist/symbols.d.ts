import type { CategorySymbol, StatusLevel } from "./grammar.js";
export type ControlIcon = "chevron-down" | "chevron-right" | "check" | "close" | "more";
export type SymbolName = CategorySymbol | StatusLevel | ControlIcon;
/** [cx, cy, r] */
export type Dot = readonly [number, number, number];
export type SymbolShape = {
    kind: "category";
    d: string;
    evenodd?: boolean;
} | {
    kind: "status";
    d: string;
    glyph: string;
    dots: readonly Dot[];
} | {
    kind: "control";
    d: string;
    dots?: readonly Dot[];
};
export declare const SYMBOLS: Readonly<Record<SymbolName, SymbolShape>>;
//# sourceMappingURL=symbols.d.ts.map