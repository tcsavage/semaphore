import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactElement } from "react";
import { Glyph } from "./Glyph.js";
import type { CategorySymbol, Hue, Pattern } from "./grammar.js";
import { Mark } from "./Mark.js";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";

export interface MenuAction {
  label: string;
  onSelect?: (item: MenuAction) => void;
  /** Makes it a checkbox item with a reserved check column. */
  checked?: boolean;
  shortcut?: string;
  hue?: Hue;
  pattern?: Pattern;
  symbol?: CategorySymbol;
  glyph?: string;
  disabled?: boolean;
  /** Destructive: red-ink text and the octagon. Put it last, after a separator. */
  danger?: boolean;
  keepOpen?: boolean;
}
export type MenuItem = MenuAction | { separator: true } | { heading: string };

export interface MenuProps {
  /** The trigger's text, or its accessible name when trigger is "icon". */
  label: string;
  items: MenuItem[];
  /** "button" (default, with a chevron) or "icon" (a quiet 28px ⋯ button). */
  trigger?: "button" | "icon";
  align?: "start" | "end";
  defaultOpen?: boolean;
  className?: string;
  triggerClassName?: string;
}

function isAction(it: MenuItem): it is MenuAction {
  return !("separator" in it) && !("heading" in it);
}

/** A button that opens a list of commands. The one floating surface. */
export function Menu({
  label,
  items,
  trigger,
  align,
  defaultOpen,
  className,
  triggerClassName,
}: MenuProps): ReactElement {
  const [open, setOpen] = useState(!!defaultOpen);
  const [active, setActive] = useState(-1);
  const wrap = useRef<HTMLDivElement>(null);
  const trig = useRef<HTMLButtonElement>(null);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const wantFocus = useRef(false);
  const menuId = useId();

  const enabled = items.flatMap((it, i) => (isAction(it) && !it.disabled ? [i] : []));
  const hasCheck = items.some((it) => isAction(it) && it.checked != null);
  const first = enabled[0] ?? -1;
  const last = enabled[enabled.length - 1] ?? -1;

  const focusTo = (i: number) => {
    wantFocus.current = true;
    setActive(i);
  };
  const openAt = (which: "first" | "last") => {
    wantFocus.current = true;
    setOpen(true);
    setActive(which === "last" ? last : first);
  };
  const close = (refocus: boolean) => {
    setOpen(false);
    setActive(-1);
    if (refocus) trig.current?.focus();
  };
  const move = (delta: number) => {
    if (!enabled.length) return;
    const k = enabled.indexOf(active);
    focusTo(enabled[(k + delta + enabled.length) % enabled.length]!);
  };
  const choose = (it: MenuAction) => {
    it.onSelect?.(it);
    if (!it.keepOpen) close(true);
  };

  useEffect(() => {
    if (open && wantFocus.current && active >= 0) refs.current[active]?.focus();
  }, [open, active]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) close(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const onTrigKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openAt("first");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      openAt("last");
    }
  };

  const onMenuKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      focusTo(first);
    } else if (e.key === "End") {
      e.preventDefault();
      focusTo(last);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close(true);
    } else if (e.key === "Tab") {
      close(false);
    } else if (e.key.length === 1 && /\S/.test(e.key)) {
      // Type-ahead: jump to the next item starting with that letter.
      const k = enabled.indexOf(active);
      const ch = e.key.toLowerCase();
      for (let n = 1; n <= enabled.length; n++) {
        const j = enabled[(k + n) % enabled.length]!;
        const it = items[j]!;
        if (isAction(it) && it.label.toLowerCase().startsWith(ch)) {
          focusTo(j);
          break;
        }
      }
    }
  };

  const icon = trigger === "icon";

  return (
    <div ref={wrap} className={cx("sm-menu-wrap", className)}>
      <button
        ref={trig}
        type="button"
        className={cx("sm-btn", icon ? "sm-btn-icon" : "sm-btn-quiet", triggerClassName)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={icon ? label : undefined}
        onClick={() => {
          if (open) close(false);
          else {
            wantFocus.current = false;
            setOpen(true);
            setActive(-1);
          }
        }}
        onKeyDown={onTrigKey}
      >
        {icon ? (
          <SymbolIcon name="more" size={16} color="var(--ink)" />
        ) : (
          <>
            <span>{label}</span>
            <SymbolIcon name="chevron-down" size={16} color="var(--ink-muted)" />
          </>
        )}
      </button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          className={cx("sm-menu", align === "end" && "sm-menu-end")}
          onKeyDown={onMenuKey}
        >
          {items.map((it, i) => {
            if ("separator" in it) return <div key={i} role="separator" className="sm-menu-sep" />;
            if ("heading" in it)
              return (
                <div key={i} role="presentation" className="sm-menu-heading">
                  {it.heading}
                </div>
              );
            const lead = it.danger ? (
              <SymbolIcon name="danger" size={16} color="var(--red)" />
            ) : it.glyph ? (
              <Glyph char={it.glyph} hue={it.hue} />
            ) : it.symbol ? (
              <SymbolIcon name={it.symbol} size={14} color={it.hue ? `var(--${it.hue}-edge)` : "var(--ink-muted)"} />
            ) : it.hue ? (
              <Mark hue={it.hue} pattern={it.pattern} size={12} />
            ) : null;
            return (
              <button
                key={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                role={it.checked != null ? "menuitemcheckbox" : "menuitem"}
                aria-checked={it.checked != null ? !!it.checked : undefined}
                aria-disabled={it.disabled || undefined}
                tabIndex={i === active ? 0 : -1}
                className={cx("sm-menu-item", i === active && "sm-menu-active", it.danger && "sm-menu-danger")}
                onMouseEnter={() => {
                  if (!it.disabled) focusTo(i);
                }}
                onClick={() => {
                  if (!it.disabled) choose(it);
                }}
              >
                {hasCheck ? (
                  <span className="sm-menu-check">
                    {it.checked ? <SymbolIcon name="check" size={16} color="var(--ink)" /> : null}
                  </span>
                ) : null}
                <span className="sm-menu-lead">{lead}</span>
                <span className="sm-menu-label">{it.label}</span>
                {it.shortcut ? <kbd className="sm-menu-kbd">{it.shortcut}</kbd> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
