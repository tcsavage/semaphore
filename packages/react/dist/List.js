import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";
/** Rows with a leading slot, a title and description, and a trailing slot. */
export function List({ items, onSelect, dense, dividers, label, className }) {
    return (_jsx("ul", { className: cx("sm-list", dense && "sm-list-dense", dividers === false && "sm-list-plain", className), "aria-label": label, children: items.map((it, i) => {
            const inner = (_jsxs(_Fragment, { children: [it.leading != null ? _jsx("span", { className: "sm-list-lead", children: it.leading }) : null, _jsxs("span", { className: "sm-list-main", children: [_jsx("span", { className: "sm-list-title", children: it.title }), it.description ? _jsx("span", { className: "sm-list-desc", children: it.description }) : null] }), it.trailing != null ? _jsx("span", { className: "sm-list-trail", children: it.trailing }) : null] }));
            return (_jsx("li", { className: cx("sm-list-item", it.selected && "sm-list-selected"), children: onSelect ? (_jsxs("button", { type: "button", className: "sm-list-row", disabled: it.disabled, "aria-current": it.selected ? "true" : undefined, onClick: () => onSelect(it, i), children: [inner, it.selected ? _jsx(SymbolIcon, { name: "check", size: 16, color: "var(--ink)", title: "Selected" }) : null] })) : (_jsx("div", { className: "sm-list-row", children: inner })) }, it.key ?? i));
        }) }));
}
//# sourceMappingURL=List.js.map