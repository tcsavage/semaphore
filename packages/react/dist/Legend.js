import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { encode } from "./grammar.js";
import { Mark } from "./Mark.js";
import { cx } from "./util.js";
/** A row (or column) of category keys, each a Mark and a label. */
export function Legend({ items, vertical, neutral, className, ...opts }) {
    return (_jsx("ul", { className: cx("sm-legend", vertical && "sm-legend-v", className), children: items.map((it, i) => {
            const enc = it.hue || it.neutral || neutral ? it : { ...encode(i, opts), ...it };
            return (_jsxs("li", { className: "sm-legend-item", children: [_jsx(Mark, { hue: enc.hue, pattern: enc.pattern, symbol: it.symbol, glyph: it.glyph, size: 14 }), _jsx("span", { className: "label", children: it.label }), it.value != null ? _jsx("span", { className: "sm-legend-value", children: it.value }) : null] }, it.label + i));
        }) }));
}
//# sourceMappingURL=Legend.js.map