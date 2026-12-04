import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./util.js";
/** A bordered tile for one thing's information. Neutral chrome: never tinted by category or status. */
export function Card({ title, subtitle, meta, actions, children, footer, dense, selected, onClick, href, as, headingLevel: Heading = "h3", id, tabIndex, className, }) {
    const interactive = !!(onClick || href);
    const Root = href ? "a" : onClick ? "button" : (as ?? "section");
    return (_jsxs(Root, { className: cx("sm-card", interactive && "sm-card-interactive", selected && "sm-card-selected", dense && "sm-card-dense", className), href: href, onClick: onClick, type: Root === "button" ? "button" : undefined, "aria-current": selected ? "true" : undefined, id: id, tabIndex: tabIndex, children: [title || meta || actions ? (_jsxs("div", { className: "sm-card-head", children: [_jsxs("div", { className: "sm-card-titles", children: [title ? _jsx(Heading, { className: "sm-card-title", children: title }) : null, subtitle ? _jsx("div", { className: "sm-card-subtitle", children: subtitle }) : null] }), meta ? _jsx("div", { className: "sm-card-meta", children: meta }) : null, actions ? _jsx("div", { className: "sm-card-actions", children: actions }) : null] })) : null, children ? _jsx("div", { className: "sm-card-body", children: children }) : null, footer ? _jsx("div", { className: "sm-card-foot", children: footer }) : null] }));
}
//# sourceMappingURL=Card.js.map