import { jsx as _jsx } from "react/jsx-runtime";
import { CHANGE } from "./grammar.js";
import { cx, hueVars, weightOf } from "./util.js";
/** One text character used as a symbol, bold in a fixed-width cell. */
export function Glyph({ change, char, hue, color, weight, boxed, size, title, className }) {
    const c = change ? CHANGE[change] : undefined;
    const ch = c ? c.char : char;
    const label = title || c?.word;
    let w = weightOf(weight, boxed ? "fill" : "text");
    if (w === "underline")
        w = "text";
    return (_jsx("span", { className: cx("sm-glyph", `sm-w-${w}`, !hue && "sm-neutral", w !== "text" && "sm-glyph-boxed", size === "lg" && "sm-glyph-lg", className), style: { ...hueVars(hue), ...(color ? { color } : null) }, role: label ? "img" : undefined, "aria-label": label || undefined, "aria-hidden": label ? undefined : true, title: label || undefined, children: ch === "~" ? _jsx("span", { className: "sm-glyph-tilde", children: ch }) : ch }));
}
//# sourceMappingURL=Glyph.js.map