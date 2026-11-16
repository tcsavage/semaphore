import type { ReactElement, ReactNode } from "react";
import { encode, type EncodeOptions, type Hue, type Pattern } from "./grammar.js";
import { Mark } from "./Mark.js";
import { cx } from "./util.js";

export interface BarDatum {
  label: string;
  value: number;
  /** Pre-formatted value. */
  display?: ReactNode;
  /** Pass the category's canonical encoding when the bars are sorted by value. */
  hue?: Hue;
  pattern?: Pattern;
}

export interface BarsProps extends EncodeOptions {
  data: BarDatum[];
  className?: string;
}

/** A horizontal bar list for categorical comparisons: hue first, then pattern. */
export function Bars({ data, className, ...opts }: BarsProps): ReactElement {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={cx("sm-bars", className)} role="list">
      {data.map((d, i) => {
        const enc = d.hue ? { hue: d.hue, pattern: d.pattern } : { ...encode(i, opts), ...d };
        return (
          <div key={d.label + i} className="sm-bar-row" role="listitem">
            <span className="sm-bar-label body-dense">
              <Mark hue={enc.hue} pattern={enc.pattern} size={12} />
              {d.label}
            </span>
            <span className="sm-bar-track">
              <span
                className={cx("sm-bar", `sm-pat-${enc.pattern ?? "solid"}`)}
                style={{
                  width: `${(100 * d.value) / max}%`,
                  backgroundColor: `var(--${enc.hue})`,
                  boxShadow: `inset 0 0 0 1px var(--${enc.hue}-edge)`,
                }}
              />
            </span>
            <span className="sm-bar-value data">{d.display ?? d.value}</span>
          </div>
        );
      })}
    </div>
  );
}
