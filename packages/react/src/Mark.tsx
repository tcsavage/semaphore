import type { ReactElement } from "react";
import { Glyph } from "./Glyph.js";
import type { CategorySymbol, Hue, Pattern } from "./grammar.js";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";

export interface MarkProps {
  hue?: Hue;
  pattern?: Pattern;
  symbol?: CategorySymbol;
  /** A text character, e.g. "λ". */
  glyph?: string;
  size?: number;
  /** Required when the mark has no text label beside it. */
  title?: string;
  className?: string;
}

/** The swatch for one category: hue × pattern, a hue-coloured symbol, or a glyph. */
export function Mark({ hue, pattern, symbol, glyph, size = 16, title, className }: MarkProps): ReactElement | null {
  if (glyph) return <Glyph char={glyph} hue={hue} title={title} className={className} />;
  if (symbol)
    return (
      <SymbolIcon
        name={symbol}
        size={size}
        color={hue ? `var(--${hue}-edge)` : "var(--ink)"}
        title={title}
        className={className}
      />
    );
  return (
    <span
      className={cx("sm-mark", `sm-pat-${pattern ?? "solid"}`, className)}
      style={{
        width: size,
        height: size,
        backgroundColor: `var(--${hue ?? "line-strong"})`,
        boxShadow: hue ? `inset 0 0 0 1px var(--${hue}-edge)` : undefined,
      }}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    />
  );
}
