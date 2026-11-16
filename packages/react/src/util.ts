import type { CSSProperties } from "react";
import { WEIGHTS, type Hue, type Weight } from "./grammar.js";

export type CSSVars = CSSProperties & Record<`--${string}`, string>;

export function cx(...names: Array<string | false | null | undefined>): string {
  return names.filter(Boolean).join(" ");
}

/** The --h / --h-soft / --h-ink / --h-edge variables the colour-weight classes read. */
export function hueVars(hue: Hue | null | undefined): CSSVars | undefined {
  if (!hue) return undefined;
  return {
    "--h": `var(--${hue})`,
    "--h-soft": `var(--${hue}-soft)`,
    "--h-ink": `var(--${hue}-ink)`,
    "--h-edge": `var(--${hue}-edge)`,
  };
}

export function weightOf(w: Weight | undefined, fallback: Weight): Weight {
  return w && WEIGHTS.includes(w) ? w : fallback;
}
