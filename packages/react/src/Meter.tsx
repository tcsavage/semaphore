import type { ReactElement, ReactNode } from "react";
import type { Hue, Pattern } from "./grammar.js";
import { cx } from "./util.js";

export interface MeterProps {
  value: number;
  /** Default 100. */
  max?: number;
  /** The category of the thing measured, never its health. No hue → ink. */
  hue?: Hue;
  pattern?: Pattern;
  label?: string;
  /** Accessible name when there is no visible label. */
  ariaLabel?: string;
  /** Pre-formatted value. Default a percentage. */
  display?: ReactNode;
  /** Draws an ink tick. */
  target?: number;
  /** "sm" is 4px, default 8px. */
  size?: "sm" | "md";
  hideValue?: boolean;
  className?: string;
}

/** A value against a known maximum, as a thin square-ended bar with the value in mono. */
export function Meter({
  value,
  max = 100,
  hue,
  pattern,
  label,
  ariaLabel,
  display,
  target,
  size,
  hideValue,
  className,
}: MeterProps): ReactElement {
  const v = Math.max(0, Math.min(max, value || 0));
  const pct = (100 * v) / max;
  const shown = display ?? `${Math.round(pct)}%`;
  return (
    <div className={cx("sm-meter", size === "sm" && "sm-meter-sm", className)}>
      {label ? <span className="sm-meter-label">{label}</span> : null}
      <span
        className="sm-meter-track"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={v}
        aria-valuetext={typeof shown === "string" ? shown : undefined}
        aria-label={label || ariaLabel}
      >
        <span
          className={cx("sm-meter-fill", pattern && `sm-pat-${pattern}`)}
          style={{
            width: `${pct}%`,
            backgroundColor: hue ? `var(--${hue})` : "var(--ink)",
            boxShadow: hue ? `inset 0 0 0 1px var(--${hue}-edge)` : undefined,
          }}
        />
        {target != null ? (
          <span className="sm-meter-target" style={{ left: `${(100 * Math.min(target, max)) / max}%` }} title="Target" />
        ) : null}
      </span>
      {hideValue ? null : <span className="sm-meter-value">{shown}</span>}
    </div>
  );
}
