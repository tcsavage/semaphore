import { jsx as _jsx } from "react/jsx-runtime";
import { Glyph } from "./Glyph.js";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";
/** The swatch for one category: hue × pattern, a hue-coloured symbol, or a glyph. */
export function Mark({ hue, pattern, symbol, glyph, size = 16, title, className }) {
    if (glyph)
        return _jsx(Glyph, { char: glyph, hue: hue, title: title, className: className });
    if (symbol)
        return (_jsx(SymbolIcon, { name: symbol, size: size, color: hue ? `var(--${hue}-edge)` : "var(--ink)", title: title, className: className }));
    return (_jsx("span", { className: cx("sm-mark", `sm-pat-${pattern ?? "solid"}`, className), style: {
            width: size,
            height: size,
            backgroundColor: `var(--${hue ?? "line-strong"})`,
            boxShadow: hue ? `inset 0 0 0 1px var(--${hue}-edge)` : undefined,
        }, role: title ? "img" : undefined, "aria-label": title, "aria-hidden": title ? undefined : true }));
}
//# sourceMappingURL=Mark.js.map