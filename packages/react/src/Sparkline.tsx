import type { ReactElement, ReactNode } from "react";
import type { Hue } from "./grammar.js";
import { cx } from "./util.js";

export interface SparklineProps {
  /** Oldest first. */
  data: number[];
  /** The series' category. Default ink. */
  hue?: Hue;
  /** Used in the spoken summary. */
  label?: string;
  width?: number;
  height?: number;
  /** Fill under the line in {hue}-soft. */
  area?: boolean;
  /** A dashed line-strong reference. */
  baseline?: number;
  /** Fix the scale across sparklines that are compared. */
  min?: number;
  max?: number;
  showValue?: boolean;
  display?: ReactNode;
  className?: string;
}

const PAD = 3;

/** The shape of a short series, with its last point marked. */
export function Sparkline({
  data,
  hue,
  label,
  width = 120,
  height = 28,
  area,
  baseline,
  min,
  max,
  showValue,
  display,
  className,
}: SparklineProps): ReactElement {
  if (data.length < 2) return <svg width={width} height={height} aria-hidden="true" />;

  const dataLo = Math.min(...data);
  const dataHi = Math.max(...data);
  const lo = min ?? dataLo;
  let hi = max ?? dataHi;
  if (hi === lo) hi = lo + 1;

  const X = (i: number) => PAD + (i * (width - 2 * PAD)) / (data.length - 1);
  const Y = (y: number) => height - PAD - ((y - lo) * (height - 2 * PAD)) / (hi - lo);
  const pts = data.map((y, i) => `${X(i).toFixed(1)},${Y(y).toFixed(1)}`);
  const col = hue ? `var(--${hue}-edge)` : "var(--ink)";
  const first = data[0]!;
  const last = data[data.length - 1]!;
  const spoken = `${label ? `${label}: ` : ""}${data.length} points, from ${first} to ${last}, low ${dataLo}, high ${dataHi}`;

  return (
    <span className={cx("sm-spark", className)}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={spoken}>
        {area ? (
          <path
            d={`M${X(0)},${height - PAD}L${pts.join("L")}L${X(data.length - 1)},${height - PAD}Z`}
            fill={hue ? `var(--${hue}-soft)` : "var(--surface-sunken)"}
          />
        ) : null}
        {baseline != null ? (
          <line
            x1={PAD}
            x2={width - PAD}
            y1={Y(baseline)}
            y2={Y(baseline)}
            stroke="var(--line-strong)"
            strokeWidth={1}
            strokeDasharray="2 3"
          />
        ) : null}
        <polyline
          points={pts.join(" ")}
          fill="none"
          stroke={col}
          strokeWidth={1.75}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx={X(data.length - 1)} cy={Y(last)} r={2.5} fill={col} />
      </svg>
      {showValue ? <span className="sm-spark-value">{display ?? last}</span> : null}
    </span>
  );
}
