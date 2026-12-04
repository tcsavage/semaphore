import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./util.js";
const PAD = 3;
/** The shape of a short series, with its last point marked. */
export function Sparkline({ data, hue, label, width = 120, height = 28, area, baseline, min, max, showValue, display, className, }) {
    if (data.length < 2)
        return _jsx("svg", { width: width, height: height, "aria-hidden": "true" });
    const dataLo = Math.min(...data);
    const dataHi = Math.max(...data);
    const lo = min ?? dataLo;
    let hi = max ?? dataHi;
    if (hi === lo)
        hi = lo + 1;
    const X = (i) => PAD + (i * (width - 2 * PAD)) / (data.length - 1);
    const Y = (y) => height - PAD - ((y - lo) * (height - 2 * PAD)) / (hi - lo);
    const pts = data.map((y, i) => `${X(i).toFixed(1)},${Y(y).toFixed(1)}`);
    const col = hue ? `var(--${hue}-edge)` : "var(--ink)";
    const first = data[0];
    const last = data[data.length - 1];
    const spoken = `${label ? `${label}: ` : ""}${data.length} points, from ${first} to ${last}, low ${dataLo}, high ${dataHi}`;
    return (_jsxs("span", { className: cx("sm-spark", className), children: [_jsxs("svg", { width: width, height: height, viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": spoken, children: [area ? (_jsx("path", { d: `M${X(0)},${height - PAD}L${pts.join("L")}L${X(data.length - 1)},${height - PAD}Z`, fill: hue ? `var(--${hue}-soft)` : "var(--surface-sunken)" })) : null, baseline != null ? (_jsx("line", { x1: PAD, x2: width - PAD, y1: Y(baseline), y2: Y(baseline), stroke: "var(--line-strong)", strokeWidth: 1, strokeDasharray: "2 3" })) : null, _jsx("polyline", { points: pts.join(" "), fill: "none", stroke: col, strokeWidth: 1.75, strokeLinejoin: "round", strokeLinecap: "round" }), _jsx("circle", { cx: X(data.length - 1), cy: Y(last), r: 2.5, fill: col })] }), showValue ? _jsx("span", { className: "sm-spark-value", children: display ?? last }) : null] }));
}
//# sourceMappingURL=Sparkline.js.map