import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Mark } from "./Mark.js";
import { Status } from "./Status.js";
import { cx } from "./util.js";
/** A KPI tile: label, one big number in mono, an optional unit, delta and status. */
export function Stat({ label, value, unit, delta, deltaUnit, deltaLabel, status, hue, pattern, symbol, className, }) {
    const arrow = delta == null ? null : delta > 0 ? "▲" : delta < 0 ? "▼" : "■";
    return (_jsxs("div", { className: cx("sm-stat", className), children: [_jsxs("div", { className: "sm-stat-head", children: [hue || symbol ? _jsx(Mark, { hue: hue, symbol: symbol, pattern: pattern, size: 12 }) : null, _jsx("span", { className: "label", children: label }), status ? _jsx(Status, { level: status }) : null] }), _jsxs("div", { className: "sm-stat-value", children: [_jsx("span", { className: "metric-xl", children: value }), unit ? _jsx("span", { className: "sm-stat-unit", children: unit }) : null] }), delta != null ? (_jsxs("div", { className: "sm-stat-delta", children: [_jsx("span", { "aria-hidden": "true", children: arrow }), " ", _jsx("span", { className: "data", children: (delta > 0 ? "+" : "") + delta + (deltaUnit ?? "") }), deltaLabel ? _jsxs("span", { className: "sm-muted", children: [" ", deltaLabel] }) : null] })) : null] }));
}
//# sourceMappingURL=Stat.js.map