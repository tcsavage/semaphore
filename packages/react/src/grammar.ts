// The encoding grammar: how a category index, a status or a change becomes a visual encoding.
// Pure data and functions, no React — usable from D3, canvas or server code too.

import { hues, type Hue } from "@tcsavage/semaphore-tokens";

export type { Hue };

/** Hues in category-slot order (cat-1 … cat-8). */
export const HUES: readonly Hue[] = hues;
/** The first six hues: keeps orange and red out of a view. */
export const SAFE_HUES: readonly Hue[] = HUES.slice(0, 6);

/** Category patterns, in order. Never diagonal: diagonals mean hazard. */
export type Pattern = "solid" | "dots" | "hlines" | "vlines" | "grid";
export const PATTERNS = ["solid", "dots", "hlines", "vlines", "grid"] as const satisfies readonly Pattern[];

export type CategorySymbol = "circle" | "square" | "diamond" | "plus" | "star" | "ring" | "frame" | "bar";
export const CATEGORY_SYMBOLS = [
  "circle",
  "square",
  "diamond",
  "plus",
  "star",
  "ring",
  "frame",
  "bar",
] as const satisfies readonly CategorySymbol[];

export type StatusLevel = "ok" | "info" | "unknown" | "warn" | "danger";
export interface StatusInfo {
  hue: Hue | null;
  symbol: StatusLevel;
  word: string;
  hazard?: boolean;
}
export const STATUS: Readonly<Record<StatusLevel, StatusInfo>> = {
  ok: { hue: "green", symbol: "ok", word: "OK" },
  info: { hue: "blue", symbol: "info", word: "Info" },
  warn: { hue: "orange", symbol: "warn", word: "Warning", hazard: true },
  danger: { hue: "red", symbol: "danger", word: "Danger", hazard: true },
  unknown: { hue: null, symbol: "unknown", word: "Unknown" },
};

/** Change kinds are a symbol dimension, never a colour: colour stays free for the view's primary category. */
export type ChangeKind = "add" | "remove" | "change" | "rename";
export const CHANGE: Readonly<Record<ChangeKind, { char: string; word: string }>> = {
  add: { char: "+", word: "added" },
  remove: { char: "−", word: "removed" }, // U+2212 MINUS SIGN, same width as +
  change: { char: "~", word: "changed" },
  rename: { char: "→", word: "renamed" },
};

/**
 * Colour weight, one per element:
 * fill (primary) › outline (secondary) › underline / text (tertiary).
 * Same hue + same weight in one view = one meaning.
 */
export type Weight = "fill" | "outline" | "underline" | "text";
export const WEIGHTS = ["fill", "outline", "underline", "text"] as const satisfies readonly Weight[];

/** Underline styles: the pattern channel of the underline weight. Wavy is excluded (reads as an error). */
export type UnderlineStyle = "solid" | "double" | "dashed" | "dotted";
export const UNDERLINES = ["solid", "double", "dashed", "dotted"] as const satisfies readonly UnderlineStyle[];

export interface EncodeOptions {
  /** Default 8; 6 keeps orange and red out of a view. */
  hues?: 6 | 8;
  /** @deprecated Use `hues: 6`. */
  hazardFree?: boolean;
}

function huesFor(opts?: EncodeOptions): readonly Hue[] {
  return opts && (opts.hues === 6 || opts.hazardFree === true) ? SAFE_HUES : HUES;
}

/**
 * Category index → visual encoding: i ↦ (HUES[i mod H], PATTERNS[⌊i / H⌋]).
 * Throws past capacity on purpose: group the tail into "Other".
 */
export function encode(i: number, opts?: EncodeOptions): { hue: Hue; pattern: Pattern } {
  const hs = huesFor(opts);
  const p = Math.floor(i / hs.length);
  if (p >= PATTERNS.length)
    throw new Error(`Semaphore.encode: more than ${hs.length * PATTERNS.length} categories — group the tail into 'Other'.`);
  return { hue: hs[i % hs.length]!, pattern: PATTERNS[p]! };
}

/** Identity → underline encoding: i ↦ (HUES[i mod H], UNDERLINES[⌊i / H⌋]). Capacity H × 4. */
export function encodeUnderline(i: number, opts?: EncodeOptions): { hue: Hue; style: UnderlineStyle } {
  const hs = huesFor(opts);
  const s = Math.floor(i / hs.length);
  if (s >= UNDERLINES.length)
    throw new Error(`Semaphore.encodeUnderline: more than ${hs.length * UNDERLINES.length} identities.`);
  return { hue: hs[i % hs.length]!, style: UNDERLINES[s]! };
}

/** How many categories `encode` can tell apart. */
export function capacity(opts?: EncodeOptions): number {
  return huesFor(opts).length * PATTERNS.length;
}
