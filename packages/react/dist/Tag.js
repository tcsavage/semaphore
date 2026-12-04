import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { SymbolIcon } from "./Symbol.js";
import { cx, hueVars, weightOf } from "./util.js";
/** A short label naming a category on a soft tint of its hue. */
export function Tag({ hue, symbol, glyph, weight, children, className }) {
    const w = weightOf(weight, "fill");
    return (_jsxs("span", { className: cx("sm-tag", `sm-w-${w}`, !hue && "sm-neutral", className), style: hueVars(hue), children: [symbol ? _jsx(SymbolIcon, { name: symbol, size: 12, color: "var(--sm-icon)" }) : null, glyph ? (_jsx("span", { className: "sm-tag-glyph", "aria-hidden": "true", children: glyph })) : null, _jsx("span", { children: children })] }));
}
//# sourceMappingURL=Tag.js.map