import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./util.js";
/** A value against a known maximum, as a thin square-ended bar with the value in mono. */
export function Meter({ value, max = 100, hue, pattern, label, ariaLabel, display, target, size, hideValue, className, }) {
    const v = Math.max(0, Math.min(max, value || 0));
    const pct = (100 * v) / max;
    const shown = display ?? `${Math.round(pct)}%`;
    return (_jsxs("div", { className: cx("sm-meter", size === "sm" && "sm-meter-sm", className), children: [label ? _jsx("span", { className: "sm-meter-label", children: label }) : null, _jsxs("span", { className: "sm-meter-track", role: "meter", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": v, "aria-valuetext": typeof shown === "string" ? shown : undefined, "aria-label": label || ariaLabel, children: [_jsx("span", { className: cx("sm-meter-fill", pattern && `sm-pat-${pattern}`), style: {
                            width: `${pct}%`,
                            backgroundColor: hue ? `var(--${hue})` : "var(--ink)",
                            boxShadow: hue ? `inset 0 0 0 1px var(--${hue}-edge)` : undefined,
                        } }), target != null ? (_jsx("span", { className: "sm-meter-target", style: { left: `${(100 * Math.min(target, max)) / max}%` }, title: "Target" })) : null] }), hideValue ? null : _jsx("span", { className: "sm-meter-value", children: shown })] }));
}
//# sourceMappingURL=Meter.js.map