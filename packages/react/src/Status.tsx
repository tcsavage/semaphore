import type { ReactElement, ReactNode } from "react";
import { STATUS, type StatusLevel, type Weight } from "./grammar.js";
import { SymbolIcon } from "./Symbol.js";
import { cx, hueVars, weightOf } from "./util.js";

export interface StatusProps {
  level: StatusLevel;
  /** Default "outline". Underline becomes outline; warn/danger never go below outline. */
  weight?: Weight;
  /** Defaults to OK, Info, Unknown, Warning, Danger. Prefer a specific word. */
  children?: ReactNode;
  className?: string;
}

/** A status badge: symbol and word, the only home of status semantics. */
export function Status({ level, weight, children, className }: StatusProps): ReactElement {
  const lvl = STATUS[level] ?? STATUS.unknown;
  const hue = lvl.hue;
  let w = weightOf(weight, "outline");
  if (w === "underline") w = "outline";
  if (lvl.hazard && w === "text") w = "outline";
  return (
    <span
      className={cx("sm-status", `sm-status-${level || "unknown"}`, lvl.hazard && "sm-status-hazard", className)}
      style={hueVars(hue)}
    >
      <span className={cx("sm-status-inner", `sm-w-${w}`, !hue && "sm-neutral")}>
        <SymbolIcon
          name={lvl.symbol}
          size={14}
          color={hue ? "var(--h-edge)" : "var(--line-strong)"}
          glyphColor={hue ? "var(--on-fill)" : "var(--surface-raised)"}
        />
        <span>{children || lvl.word}</span>
      </span>
    </span>
  );
}
