// Symbol shapes on a 16-unit grid. Category shapes are filled silhouettes; status shapes carry a
// knocked-out glyph; control icons are 1.75px strokes.

import type { CategorySymbol, StatusLevel } from "./grammar.js";

export type ControlIcon = "chevron-down" | "chevron-right" | "check" | "close" | "more";
export type SymbolName = CategorySymbol | StatusLevel | ControlIcon;

/** [cx, cy, r] */
export type Dot = readonly [number, number, number];

export type SymbolShape =
  | { kind: "category"; d: string; evenodd?: boolean }
  | { kind: "status"; d: string; glyph: string; dots: readonly Dot[] }
  | { kind: "control"; d: string; dots?: readonly Dot[] };

export const SYMBOLS: Readonly<Record<SymbolName, SymbolShape>> = {
  circle: { kind: "category", d: "M8 2a6 6 0 1 0 0 12A6 6 0 1 0 8 2Z" },
  square: { kind: "category", d: "M2.5 2.5h11v11h-11Z" },
  diamond: { kind: "category", d: "M8 1.2 14.8 8 8 14.8 1.2 8Z" },
  plus: { kind: "category", d: "M6 1.5h4V6h4.5v4H10v4.5H6V10H1.5V6H6Z" },
  star: {
    kind: "category",
    d: "M8.00 1.40L9.70 6.25L14.85 6.38L10.76 9.50L12.23 14.42L8.00 11.50L3.77 14.42L5.24 9.50L1.15 6.38L6.30 6.25Z",
  },
  ring: {
    kind: "category",
    d: "M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 1 0 0-13Zm0 3.25a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 1 1 0-6.5Z",
    evenodd: true,
  },
  frame: { kind: "category", d: "M2 2h12v12H2Zm3.25 3.25v5.5h5.5v-5.5Z", evenodd: true },
  bar: { kind: "category", d: "M1.5 5.5h13v5h-13Z" },
  ok: { kind: "status", d: "M8 1a7 7 0 1 0 0 14A7 7 0 1 0 8 1Z", glyph: "M4.7 8.3 7 10.6l4.4-4.9", dots: [] },
  info: { kind: "status", d: "M8 1a7 7 0 1 0 0 14A7 7 0 1 0 8 1Z", glyph: "M8 7.2v4.4", dots: [[8, 4.8, 1.15]] },
  unknown: {
    kind: "status",
    d: "M8 1a7 7 0 1 0 0 14A7 7 0 1 0 8 1Z",
    glyph: "M5.9 6.1a2.15 2.15 0 1 1 3 2c-.6.3-.9.7-.9 1.3v.4",
    dots: [[8, 12, 1.05]],
  },
  warn: { kind: "status", d: "M8 1.3 15.3 14.4H.7Z", glyph: "M8 6.2v3.6", dots: [[8, 12, 1.05]] },
  danger: {
    kind: "status",
    d: "M14.84 10.83L10.83 14.84L5.17 14.84L1.16 10.83L1.16 5.17L5.17 1.16L10.83 1.16L14.84 5.17Z",
    glyph: "M8 4.2v4.6",
    dots: [[8, 11.3, 1.15]],
  },
  "chevron-down": { kind: "control", d: "M4 6.25 8 10.25l4-4" },
  "chevron-right": { kind: "control", d: "M6.25 4l4 4-4 4" },
  check: { kind: "control", d: "M3.5 8.5l3 3 6-7" },
  close: { kind: "control", d: "M4.5 4.5l7 7M11.5 4.5l-7 7" },
  more: {
    kind: "control",
    d: "",
    dots: [
      [3.5, 8, 1.4],
      [8, 8, 1.4],
      [12.5, 8, 1.4],
    ],
  },
};
