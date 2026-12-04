import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Glyph } from "./Glyph.js";
import { cx } from "./util.js";
/** Diff lines with gutter glyphs. Change kind is glyph and tone, never red/green. */
export function DiffHunk({ lines, header, hue, className }) {
    return (_jsxs("div", { className: cx("sm-hunk", className), children: [header ? _jsx("div", { className: "sm-hunk-head", children: header }) : null, lines.map((l, i) => {
                const kind = l.change ?? "context";
                const bg = kind === "add" ? { background: hue ? `var(--${hue}-soft)` : "var(--selection)" } : undefined;
                return (_jsxs("div", { className: cx("sm-hunk-line", `sm-hunk-${kind}`), style: bg, children: [_jsx("span", { className: "sm-hunk-num", children: l.old ?? "" }), _jsx("span", { className: "sm-hunk-num", children: l.new ?? "" }), l.change ? _jsx(Glyph, { change: l.change, hue: hue }) : _jsx("span", {}), _jsx("span", { className: "sm-hunk-text", children: l.text })] }, i));
            })] }));
}
//# sourceMappingURL=DiffHunk.js.map