import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useId, useRef, useState } from "react";
import { Glyph } from "./Glyph.js";
import { Mark } from "./Mark.js";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";
function isAction(it) {
    return !("separator" in it) && !("heading" in it);
}
/** A button that opens a list of commands. The one floating surface. */
export function Menu({ label, items, trigger, align, defaultOpen, className, triggerClassName, }) {
    const [open, setOpen] = useState(!!defaultOpen);
    const [active, setActive] = useState(-1);
    const wrap = useRef(null);
    const trig = useRef(null);
    const refs = useRef([]);
    const wantFocus = useRef(false);
    const menuId = useId();
    const enabled = items.flatMap((it, i) => (isAction(it) && !it.disabled ? [i] : []));
    const hasCheck = items.some((it) => isAction(it) && it.checked != null);
    const first = enabled[0] ?? -1;
    const last = enabled[enabled.length - 1] ?? -1;
    const focusTo = (i) => {
        wantFocus.current = true;
        setActive(i);
    };
    const openAt = (which) => {
        wantFocus.current = true;
        setOpen(true);
        setActive(which === "last" ? last : first);
    };
    const close = (refocus) => {
        setOpen(false);
        setActive(-1);
        if (refocus)
            trig.current?.focus();
    };
    const move = (delta) => {
        if (!enabled.length)
            return;
        const k = enabled.indexOf(active);
        focusTo(enabled[(k + delta + enabled.length) % enabled.length]);
    };
    const choose = (it) => {
        it.onSelect?.(it);
        if (!it.keepOpen)
            close(true);
    };
    useEffect(() => {
        if (open && wantFocus.current && active >= 0)
            refs.current[active]?.focus();
    }, [open, active]);
    useEffect(() => {
        if (!open)
            return;
        const onDown = (e) => {
            if (wrap.current && !wrap.current.contains(e.target))
                close(false);
        };
        document.addEventListener("mousedown", onDown);
        return () => document.removeEventListener("mousedown", onDown);
    }, [open]);
    const onTrigKey = (e) => {
        if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openAt("first");
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            openAt("last");
        }
    };
    const onMenuKey = (e) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            move(1);
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            move(-1);
        }
        else if (e.key === "Home") {
            e.preventDefault();
            focusTo(first);
        }
        else if (e.key === "End") {
            e.preventDefault();
            focusTo(last);
        }
        else if (e.key === "Escape") {
            e.preventDefault();
            close(true);
        }
        else if (e.key === "Tab") {
            close(false);
        }
        else if (e.key.length === 1 && /\S/.test(e.key)) {
            // Type-ahead: jump to the next item starting with that letter.
            const k = enabled.indexOf(active);
            const ch = e.key.toLowerCase();
            for (let n = 1; n <= enabled.length; n++) {
                const j = enabled[(k + n) % enabled.length];
                const it = items[j];
                if (isAction(it) && it.label.toLowerCase().startsWith(ch)) {
                    focusTo(j);
                    break;
                }
            }
        }
    };
    const icon = trigger === "icon";
    return (_jsxs("div", { ref: wrap, className: cx("sm-menu-wrap", className), children: [_jsx("button", { ref: trig, type: "button", className: cx("sm-btn", icon ? "sm-btn-icon" : "sm-btn-quiet", triggerClassName), "aria-haspopup": "menu", "aria-expanded": open, "aria-controls": menuId, "aria-label": icon ? label : undefined, onClick: () => {
                    if (open)
                        close(false);
                    else {
                        wantFocus.current = false;
                        setOpen(true);
                        setActive(-1);
                    }
                }, onKeyDown: onTrigKey, children: icon ? (_jsx(SymbolIcon, { name: "more", size: 16, color: "var(--ink)" })) : (_jsxs(_Fragment, { children: [_jsx("span", { children: label }), _jsx(SymbolIcon, { name: "chevron-down", size: 16, color: "var(--ink-muted)" })] })) }), open ? (_jsx("div", { id: menuId, role: "menu", "aria-label": label, className: cx("sm-menu", align === "end" && "sm-menu-end"), onKeyDown: onMenuKey, children: items.map((it, i) => {
                    if ("separator" in it)
                        return _jsx("div", { role: "separator", className: "sm-menu-sep" }, i);
                    if ("heading" in it)
                        return (_jsx("div", { role: "presentation", className: "sm-menu-heading", children: it.heading }, i));
                    const lead = it.danger ? (_jsx(SymbolIcon, { name: "danger", size: 16, color: "var(--red)" })) : it.glyph ? (_jsx(Glyph, { char: it.glyph, hue: it.hue })) : it.symbol ? (_jsx(SymbolIcon, { name: it.symbol, size: 14, color: it.hue ? `var(--${it.hue}-edge)` : "var(--ink-muted)" })) : it.hue ? (_jsx(Mark, { hue: it.hue, pattern: it.pattern, size: 12 })) : null;
                    return (_jsxs("button", { ref: (el) => {
                            refs.current[i] = el;
                        }, type: "button", role: it.checked != null ? "menuitemcheckbox" : "menuitem", "aria-checked": it.checked != null ? !!it.checked : undefined, "aria-disabled": it.disabled || undefined, tabIndex: i === active ? 0 : -1, className: cx("sm-menu-item", i === active && "sm-menu-active", it.danger && "sm-menu-danger"), onMouseEnter: () => {
                            if (!it.disabled)
                                focusTo(i);
                        }, onClick: () => {
                            if (!it.disabled)
                                choose(it);
                        }, children: [hasCheck ? (_jsx("span", { className: "sm-menu-check", children: it.checked ? _jsx(SymbolIcon, { name: "check", size: 16, color: "var(--ink)" }) : null })) : null, _jsx("span", { className: "sm-menu-lead", children: lead }), _jsx("span", { className: "sm-menu-label", children: it.label }), it.shortcut ? _jsx("kbd", { className: "sm-menu-kbd", children: it.shortcut }) : null] }, i));
                }) })) : null] }));
}
//# sourceMappingURL=Menu.js.map