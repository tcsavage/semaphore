import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from "react";
import { SymbolIcon } from "./Symbol.js";
import { cx } from "./util.js";
/** A button that shows and hides a region. */
export function Disclosure({ summary, children, meta, defaultOpen, open: controlled, onToggle, variant, className, }) {
    const [inner, setInner] = useState(!!defaultOpen);
    const open = controlled ?? inner;
    const id = useId();
    const toggle = () => {
        const next = !open;
        if (controlled == null)
            setInner(next);
        onToggle?.(next);
    };
    return (_jsxs("div", { className: cx("sm-disc", open && "sm-disc-open", variant === "section" && "sm-disc-section", className), children: [_jsxs("button", { type: "button", className: "sm-disc-trigger", "aria-expanded": open, "aria-controls": id, onClick: toggle, children: [_jsx(SymbolIcon, { name: "chevron-right", size: 16, color: "var(--ink-muted)", className: "sm-disc-chev" }), _jsx("span", { className: "sm-disc-summary", children: summary }), meta != null ? _jsx("span", { className: "sm-disc-meta", children: meta }) : null] }), _jsx("div", { id: id, className: "sm-disc-panel", hidden: !open, children: children })] }));
}
//# sourceMappingURL=Disclosure.js.map