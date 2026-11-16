import type { ReactElement, ReactNode } from "react";
import { Glyph } from "./Glyph.js";
import type { Hue } from "./grammar.js";
import { cx } from "./util.js";

export interface DiffLine {
  /** Omit for a context line. */
  change?: "add" | "remove";
  old?: number;
  new?: number;
  text: string;
}

export interface DiffHunkProps {
  lines: DiffLine[];
  /** The `@@ … @@` line. */
  header?: ReactNode;
  /** The category of the file the hunk belongs to. */
  hue?: Hue;
  className?: string;
}

/** Diff lines with gutter glyphs. Change kind is glyph and tone, never red/green. */
export function DiffHunk({ lines, header, hue, className }: DiffHunkProps): ReactElement {
  return (
    <div className={cx("sm-hunk", className)}>
      {header ? <div className="sm-hunk-head">{header}</div> : null}
      {lines.map((l, i) => {
        const kind = l.change ?? "context";
        const bg = kind === "add" ? { background: hue ? `var(--${hue}-soft)` : "var(--selection)" } : undefined;
        return (
          <div key={i} className={cx("sm-hunk-line", `sm-hunk-${kind}`)} style={bg}>
            <span className="sm-hunk-num">{l.old ?? ""}</span>
            <span className="sm-hunk-num">{l.new ?? ""}</span>
            {l.change ? <Glyph change={l.change} hue={hue} /> : <span />}
            <span className="sm-hunk-text">{l.text}</span>
          </div>
        );
      })}
    </div>
  );
}
