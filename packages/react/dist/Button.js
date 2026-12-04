import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef } from "react";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";
/** A command. Neutral by default, because colour is reserved for signals. */
export const Button = forwardRef(function Button({ variant = "quiet", icon, className, children, type = "button", ...rest }, ref) {
    return (_jsxs("button", { ref: ref, type: type, ...rest, className: cx("sm-btn", `sm-btn-${variant}`, className), children: [variant === "danger" ? (_jsx(SymbolIcon, { name: "danger", size: 16, color: "var(--red)" })) : icon ? (_jsx(SymbolIcon, { name: icon, size: 16 })) : null, _jsx("span", { children: children })] }));
});
//# sourceMappingURL=Button.js.map