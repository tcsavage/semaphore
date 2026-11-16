import type { ReactElement } from "react";
import { Glyph } from "./Glyph.js";
import type { ChangeKind, Hue } from "./grammar.js";
import { cx } from "./util.js";

export interface ChangeItem {
  path: string;
  change: ChangeKind;
  /** The item's category (module, area), from `encode`. */
  hue?: Hue;
  /** A second glyph for what the item is (λ function, Σ type…). */
  kind?: string;
  /** Spoken name of `kind`. */
  kindLabel?: string;
  added?: number;
  removed?: number;
}

export interface ChangeListProps {
  items: ChangeItem[];
  className?: string;
}

/** Changed items with a change glyph, coloured by category, never by change kind. */
export function ChangeList({ items, className }: ChangeListProps): ReactElement {
  return (
    <ul className={cx("sm-changes", className)}>
      {items.map((it, i) => (
        <li key={it.path + i} className={cx("sm-change-row", `sm-change-${it.change}`)}>
          <span style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
            <Glyph change={it.change} hue={it.hue} boxed />
            {it.kind ? <Glyph char={it.kind} hue={it.hue} title={it.kindLabel} /> : null}
          </span>
          <span className="sm-change-path" title={it.path}>
            {it.path}
          </span>
          <span className="sm-change-counts">
            {it.added != null ? (
              <span>
                <b>+</b>
                {it.added}
              </span>
            ) : null}
            {it.removed != null ? (
              <span>
                <b>{"−"}</b>
                {it.removed}
              </span>
            ) : null}
          </span>
        </li>
      ))}
    </ul>
  );
}
