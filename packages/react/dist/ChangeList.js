import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Glyph } from "./Glyph.js";
import { cx } from "./util.js";
/** Changed items with a change glyph, coloured by category, never by change kind. */
export function ChangeList({ items, className }) {
    return (_jsx("ul", { className: cx("sm-changes", className), children: items.map((it, i) => (_jsxs("li", { className: cx("sm-change-row", `sm-change-${it.change}`), children: [_jsxs("span", { style: { display: "inline-flex", gap: 4, alignItems: "center" }, children: [_jsx(Glyph, { change: it.change, hue: it.hue, boxed: true }), it.kind ? _jsx(Glyph, { char: it.kind, hue: it.hue, title: it.kindLabel }) : null] }), _jsx("span", { className: "sm-change-path", title: it.path, children: it.path }), _jsxs("span", { className: "sm-change-counts", children: [it.added != null ? (_jsxs("span", { children: [_jsx("b", { children: "+" }), it.added] })) : null, it.removed != null ? (_jsxs("span", { children: [_jsx("b", { children: "−" }), it.removed] })) : null] })] }, it.path + i))) }));
}
//# sourceMappingURL=ChangeList.js.map