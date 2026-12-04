import { jsx as _jsx } from "react/jsx-runtime";
import { encodeUnderline } from "./grammar.js";
import { cx } from "./util.js";
/** A word or name carrying a colour identity through a thick coloured underline. Never on links. */
export function Underline({ children, index, hue, style, hues, title, className }) {
    const enc = hue ? { hue, style: style ?? "solid" } : index != null ? encodeUnderline(index, { hues }) : null;
    if (!enc)
        return _jsx("span", { className: className, children: children });
    return (_jsx("span", { className: cx("sm-u", `sm-hue-${enc.hue}`, enc.style !== "solid" && `sm-u-${enc.style}`, className), title: title, children: children }));
}
//# sourceMappingURL=Underline.js.map