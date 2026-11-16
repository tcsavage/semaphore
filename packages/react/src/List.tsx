import type { Key, ReactElement, ReactNode } from "react";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";

export interface ListItem {
  key?: Key;
  /** A time, Mark, Glyph or Symbol. */
  leading?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** A count, value or Status. */
  trailing?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
}

export interface ListProps {
  items: ListItem[];
  /** Makes rows buttons. */
  onSelect?: (item: ListItem, index: number) => void;
  /** 32px rows; default 44px. */
  dense?: boolean;
  /** Default true. */
  dividers?: boolean;
  /** Accessible name. */
  label?: string;
  className?: string;
}

/** Rows with a leading slot, a title and description, and a trailing slot. */
export function List({ items, onSelect, dense, dividers, label, className }: ListProps): ReactElement {
  return (
    <ul
      className={cx("sm-list", dense && "sm-list-dense", dividers === false && "sm-list-plain", className)}
      aria-label={label}
    >
      {items.map((it, i) => {
        const inner = (
          <>
            {it.leading != null ? <span className="sm-list-lead">{it.leading}</span> : null}
            <span className="sm-list-main">
              <span className="sm-list-title">{it.title}</span>
              {it.description ? <span className="sm-list-desc">{it.description}</span> : null}
            </span>
            {it.trailing != null ? <span className="sm-list-trail">{it.trailing}</span> : null}
          </>
        );
        return (
          <li key={it.key ?? i} className={cx("sm-list-item", it.selected && "sm-list-selected")}>
            {onSelect ? (
              <button
                type="button"
                className="sm-list-row"
                disabled={it.disabled}
                aria-current={it.selected ? "true" : undefined}
                onClick={() => onSelect(it, i)}
              >
                {inner}
                {it.selected ? <SymbolIcon name="check" size={16} color="var(--ink)" title="Selected" /> : null}
              </button>
            ) : (
              <div className="sm-list-row">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
