import { type Hue } from "@tcsavage/semaphore-tokens";
export type { Hue };
/** Hues in category-slot order (cat-1 … cat-8). */
export declare const HUES: readonly Hue[];
/** The first six hues: keeps orange and red out of a view. */
export declare const SAFE_HUES: readonly Hue[];
/** Category patterns, in order. Never diagonal: diagonals mean hazard. */
export type Pattern = "solid" | "dots" | "hlines" | "vlines" | "grid";
export declare const PATTERNS: readonly ["solid", "dots", "hlines", "vlines", "grid"];
export type CategorySymbol = "circle" | "square" | "diamond" | "plus" | "star" | "ring" | "frame" | "bar";
export declare const CATEGORY_SYMBOLS: readonly ["circle", "square", "diamond", "plus", "star", "ring", "frame", "bar"];
export type StatusLevel = "ok" | "info" | "unknown" | "warn" | "danger";
export interface StatusInfo {
    hue: Hue | null;
    symbol: StatusLevel;
    word: string;
    hazard?: boolean;
}
export declare const STATUS: Readonly<Record<StatusLevel, StatusInfo>>;
/** Change kinds are a symbol dimension, never a colour: colour stays free for the view's primary category. */
export type ChangeKind = "add" | "remove" | "change" | "rename";
export declare const CHANGE: Readonly<Record<ChangeKind, {
    char: string;
    word: string;
}>>;
/**
 * Colour weight, one per element:
 * fill (primary) › outline (secondary) › underline / text (tertiary).
 * Same hue + same weight in one view = one meaning.
 */
export type Weight = "fill" | "outline" | "underline" | "text";
export declare const WEIGHTS: readonly ["fill", "outline", "underline", "text"];
/** Underline styles: the pattern channel of the underline weight. Wavy is excluded (reads as an error). */
export type UnderlineStyle = "solid" | "double" | "dashed" | "dotted";
export declare const UNDERLINES: readonly ["solid", "double", "dashed", "dotted"];
export interface EncodeOptions {
    /** Default 8; 6 keeps orange and red out of a view. */
    hues?: 6 | 8;
    /** @deprecated Use `hues: 6`. */
    hazardFree?: boolean;
}
/**
 * Category index → visual encoding: i ↦ (HUES[i mod H], PATTERNS[⌊i / H⌋]).
 * Throws past capacity on purpose: group the tail into "Other".
 */
export declare function encode(i: number, opts?: EncodeOptions): {
    hue: Hue;
    pattern: Pattern;
};
/** Identity → underline encoding: i ↦ (HUES[i mod H], UNDERLINES[⌊i / H⌋]). Capacity H × 4. */
export declare function encodeUnderline(i: number, opts?: EncodeOptions): {
    hue: Hue;
    style: UnderlineStyle;
};
/** How many categories `encode` can tell apart. */
export declare function capacity(opts?: EncodeOptions): number;
//# sourceMappingURL=grammar.d.ts.map