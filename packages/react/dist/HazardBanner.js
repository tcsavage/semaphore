import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { STATUS } from "./grammar.js";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";
/** A full-width notice for a live hazard: a strip of hazard tape over a tinted body. */
export function HazardBanner({ level, title, children, action, className }) {
    const lvl = level === "warn" ? STATUS.warn : STATUS.danger;
    const hue = lvl.hue;
    return (_jsxs("section", { className: cx("sm-banner", className), role: level === "warn" ? "status" : "alert", style: { background: `var(--${hue}-soft)`, borderColor: `var(--${hue})` }, children: [_jsx("div", { className: "sm-banner-tape sm-hazard", style: { backgroundColor: `var(--${hue})` }, "aria-hidden": "true" }), _jsxs("div", { className: "sm-banner-body", children: [_jsx(SymbolIcon, { name: lvl.symbol, size: 24, color: `var(--${hue})`, title: lvl.word }), _jsxs("div", { className: "sm-banner-text", children: [_jsx("div", { className: "subheading", style: { color: `var(--${hue}-ink)` }, children: title }), children ? _jsx("div", { className: "body-dense sm-banner-detail", children: children }) : null] }), action ?? null] })] }));
}
//# sourceMappingURL=HazardBanner.js.map