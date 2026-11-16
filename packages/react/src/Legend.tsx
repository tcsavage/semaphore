import type { ReactElement, ReactNode } from "react";
import { encode, type CategorySymbol, type EncodeOptions, type Hue, type Pattern } from "./grammar.js";
import { Mark } from "./Mark.js";
import { cx } from "./util.js";

export interface LegendItem {
  label: string;
  hue?: Hue;
  pattern?: Pattern;
  symbol?: CategorySymbol;
  glyph?: string;
  /** Render in ink, don't encode. */
  neutral?: boolean;
  /** Right-aligned mono value, e.g. a total. */
  value?: ReactNode;
}

export interface LegendProps extends EncodeOptions {
  /** In canonical order. Items without a hue are encoded by position. */
  items: LegendItem[];
  vertical?: boolean;
  /** A legend of a non-colour dimension (symbols, glyphs). */
  neutral?: boolean;
  className?: string;
}

/** A row (or column) of category keys, each a Mark and a label. */
export function Legend({ items, vertical, neutral, className, ...opts }: LegendProps): ReactElement {
  return (
    <ul className={cx("sm-legend", vertical && "sm-legend-v", className)}>
      {items.map((it, i) => {
        const enc = it.hue || it.neutral || neutral ? it : { ...encode(i, opts), ...it };
        return (
          <li key={it.label + i} className="sm-legend-item">
            <Mark hue={enc.hue} pattern={enc.pattern} symbol={it.symbol} glyph={it.glyph} size={14} />
            <span className="label">{it.label}</span>
            {it.value != null ? <span className="sm-legend-value">{it.value}</span> : null}
          </li>
        );
      })}
    </ul>
  );
}
