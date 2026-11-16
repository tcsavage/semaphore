import type { ReactElement } from "react";
import { CHANGE, type ChangeKind, type Hue, type Weight } from "./grammar.js";
import { cx, hueVars, weightOf } from "./util.js";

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
export function Glyph({ change, char, hue, color, weight, boxed, size, title, className }: GlyphProps): ReactElement {
  const c = change ? CHANGE[change] : undefined;
  const ch = c ? c.char : char;
  const label = title || c?.word;
  let w = weightOf(weight, boxed ? "fill" : "text");
  if (w === "underline") w = "text";
  return (
    <span
      className={cx(
        "sm-glyph",
        `sm-w-${w}`,
        !hue && "sm-neutral",
        w !== "text" && "sm-glyph-boxed",
        size === "lg" && "sm-glyph-lg",
        className,
      )}
      style={{ ...hueVars(hue), ...(color ? { color } : null) }}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      title={label || undefined}
    >
      {ch === "~" ? <span className="sm-glyph-tilde">{ch}</span> : ch}
    </span>
  );
}
