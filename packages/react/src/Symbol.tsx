import type { ReactElement } from "react";
import { SYMBOLS, type SymbolName } from "./symbols.js";
import { cx } from "./util.js";

export interface SymbolProps {
  name: SymbolName;
  /** 12, 16, 20 or 24. Default 16. */
  size?: number;
  /** Shape colour. Default currentColor. */
  color?: string;
  /** Status glyph colour. Default on-fill. */
  glyphColor?: string;
  /** Announce the symbol; omit when a text label sits beside it. */
  title?: string;
  className?: string;
}

/** A 16-unit shape that carries a category or a status without relying on colour. */
export function SymbolIcon({ name, size = 16, color, glyphColor, title, className }: SymbolProps): ReactElement | null {
  const s = SYMBOLS[name];
  if (!s) return null;
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true as const };
  const shapeColor = color ?? "currentColor";
  const svg = { className: cx("sm-symbol", className), viewBox: "0 0 16 16", width: size, height: size, ...a11y };

  if (s.kind === "control") {
    return (
      <svg {...svg}>
        {s.d ? (
          <path d={s.d} fill="none" stroke={shapeColor} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
        ) : null}
        {(s.dots ?? []).map(([cx_, cy, r], j) => (
          <circle key={j} cx={cx_} cy={cy} r={r} fill={shapeColor} />
        ))}
      </svg>
    );
  }

  const status = s.kind === "status";
  const g = glyphColor ?? "var(--on-fill)";
  return (
    <svg {...svg}>
      <path
        d={s.d}
        fill={shapeColor}
        fillRule={s.kind === "category" && s.evenodd ? "evenodd" : undefined}
        stroke={status ? shapeColor : undefined}
        strokeWidth={status ? 0.6 : undefined}
        strokeLinejoin="round"
      />
      {status ? (
        <>
          <path d={s.glyph} fill="none" stroke={g} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
          {s.dots.map(([cx_, cy, r], j) => (
            <circle key={j} cx={cx_} cy={cy} r={r} fill={g} />
          ))}
        </>
      ) : null}
    </svg>
  );
}
