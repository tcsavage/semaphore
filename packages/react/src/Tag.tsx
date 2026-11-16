import type { ReactElement, ReactNode } from "react";
import type { CategorySymbol, Hue, Weight } from "./grammar.js";
import { SymbolIcon } from "./Symbol.js";
import { cx, hueVars, weightOf } from "./util.js";

export interface TagProps {
  /** No hue gives a neutral tag for non-semantic labels such as versions. */
  hue?: Hue;
  symbol?: CategorySymbol;
  glyph?: string;
  /** Default "fill". */
  weight?: Weight;
  children?: ReactNode;
  className?: string;
}

/** A short label naming a category on a soft tint of its hue. */
export function Tag({ hue, symbol, glyph, weight, children, className }: TagProps): ReactElement {
  const w = weightOf(weight, "fill");
  return (
    <span className={cx("sm-tag", `sm-w-${w}`, !hue && "sm-neutral", className)} style={hueVars(hue)}>
      {symbol ? <SymbolIcon name={symbol} size={12} color="var(--sm-icon)" /> : null}
      {glyph ? (
        <span className="sm-tag-glyph" aria-hidden="true">
          {glyph}
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}
