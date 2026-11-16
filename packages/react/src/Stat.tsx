import type { ReactElement } from "react";
import type { CategorySymbol, Hue, Pattern, StatusLevel } from "./grammar.js";
import { Mark } from "./Mark.js";
import { Status } from "./Status.js";
import { cx } from "./util.js";

export interface StatProps {
  label: string;
  /** Pre-formatted: thousands separators, fixed decimals. */
  value: string;
  unit?: string;
  /** Shown in neutral ink with an arrow: direction is not judgement. */
  delta?: number;
  deltaUnit?: string;
  deltaLabel?: string;
  /** Whether the number is good or bad. */
  status?: StatusLevel;
  /** When the number belongs to a category shown elsewhere. */
  hue?: Hue;
  pattern?: Pattern;
  symbol?: CategorySymbol;
  className?: string;
}

/** A KPI tile: label, one big number in mono, an optional unit, delta and status. */
export function Stat({
  label,
  value,
  unit,
  delta,
  deltaUnit,
  deltaLabel,
  status,
  hue,
  pattern,
  symbol,
  className,
}: StatProps): ReactElement {
  const arrow = delta == null ? null : delta > 0 ? "▲" : delta < 0 ? "▼" : "■";
  return (
    <div className={cx("sm-stat", className)}>
      <div className="sm-stat-head">
        {hue || symbol ? <Mark hue={hue} symbol={symbol} pattern={pattern} size={12} /> : null}
        <span className="label">{label}</span>
        {status ? <Status level={status} /> : null}
      </div>
      <div className="sm-stat-value">
        <span className="metric-xl">{value}</span>
        {unit ? <span className="sm-stat-unit">{unit}</span> : null}
      </div>
      {delta != null ? (
        <div className="sm-stat-delta">
          <span aria-hidden="true">{arrow}</span>{" "}
          <span className="data">{(delta > 0 ? "+" : "") + delta + (deltaUnit ?? "")}</span>
          {deltaLabel ? <span className="sm-muted"> {deltaLabel}</span> : null}
        </div>
      ) : null}
    </div>
  );
}
