import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { SYMBOLS } from "./symbols.js";
import { cx } from "./util.js";
/** A 16-unit shape that carries a category or a status without relying on colour. */
export function SymbolIcon({ name, size = 16, color, glyphColor, title, className }) {
    const s = SYMBOLS[name];
    if (!s)
        return null;
    const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true };
    const shapeColor = color ?? "currentColor";
    const svg = { className: cx("sm-symbol", className), viewBox: "0 0 16 16", width: size, height: size, ...a11y };
    if (s.kind === "control") {
        return (_jsxs("svg", { ...svg, children: [s.d ? (_jsx("path", { d: s.d, fill: "none", stroke: shapeColor, strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" })) : null, (s.dots ?? []).map(([cx_, cy, r], j) => (_jsx("circle", { cx: cx_, cy: cy, r: r, fill: shapeColor }, j)))] }));
    }
    const status = s.kind === "status";
    const g = glyphColor ?? "var(--on-fill)";
    return (_jsxs("svg", { ...svg, children: [_jsx("path", { d: s.d, fill: shapeColor, fillRule: s.kind === "category" && s.evenodd ? "evenodd" : undefined, stroke: status ? shapeColor : undefined, strokeWidth: status ? 0.6 : undefined, strokeLinejoin: "round" }), status ? (_jsxs(_Fragment, { children: [_jsx("path", { d: s.glyph, fill: "none", stroke: g, strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }), s.dots.map(([cx_, cy, r], j) => (_jsx("circle", { cx: cx_, cy: cy, r: r, fill: g }, j)))] })) : null] }));
}
//# sourceMappingURL=Symbol.js.map