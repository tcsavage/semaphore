import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { encode } from "./grammar.js";
import { Mark } from "./Mark.js";
import { cx } from "./util.js";
/** A horizontal bar list for categorical comparisons: hue first, then pattern. */
export function Bars({ data, className, ...opts }) {
    const max = Math.max(...data.map((d) => d.value), 1);
    return (_jsx("div", { className: cx("sm-bars", className), role: "list", children: data.map((d, i) => {
            const enc = d.hue ? { hue: d.hue, pattern: d.pattern } : { ...encode(i, opts), ...d };
            return (_jsxs("div", { className: "sm-bar-row", role: "listitem", children: [_jsxs("span", { className: "sm-bar-label body-dense", children: [_jsx(Mark, { hue: enc.hue, pattern: enc.pattern, size: 12 }), d.label] }), _jsx("span", { className: "sm-bar-track", children: _jsx("span", { className: cx("sm-bar", `sm-pat-${enc.pattern ?? "solid"}`), style: {
                                width: `${(100 * d.value) / max}%`,
                                backgroundColor: `var(--${enc.hue})`,
                                boxShadow: `inset 0 0 0 1px var(--${enc.hue}-edge)`,
                            } }) }), _jsx("span", { className: "sm-bar-value data", children: d.display ?? d.value })] }, d.label + i));
        }) }));
}
//# sourceMappingURL=Bars.js.map