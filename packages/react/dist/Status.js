import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { STATUS } from "./grammar.js";
import { SymbolIcon } from "./Symbol.js";
import { cx, hueVars, weightOf } from "./util.js";
/** A status badge: symbol and word, the only home of status semantics. */
export function Status({ level, weight, children, className }) {
    const lvl = STATUS[level] ?? STATUS.unknown;
    const hue = lvl.hue;
    let w = weightOf(weight, "outline");
    if (w === "underline")
        w = "outline";
    if (lvl.hazard && w === "text")
        w = "outline";
    return (_jsx("span", { className: cx("sm-status", `sm-status-${level || "unknown"}`, lvl.hazard && "sm-status-hazard", className), style: hueVars(hue), children: _jsxs("span", { className: cx("sm-status-inner", `sm-w-${w}`, !hue && "sm-neutral"), children: [_jsx(SymbolIcon, { name: lvl.symbol, size: 14, color: hue ? "var(--h-edge)" : "var(--line-strong)", glyphColor: hue ? "var(--on-fill)" : "var(--surface-raised)" }), _jsx("span", { children: children || lvl.word })] }) }));
}
//# sourceMappingURL=Status.js.map