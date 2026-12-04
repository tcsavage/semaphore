import { color, fontFamily, pattern, radius, shadow, spacing, stroke, textStyles, themes } from "./generated.js";
export * from "./generated.js";
/** `var(--name)`, for inline styles that must follow the active theme. */
export function cssVar(token) {
    return `var(--${token})`;
}
/** A colour's resolved value in a theme, for canvases, charts and other non-CSS output. */
export function colorValue(token, theme = "light") {
    return color[theme][token];
}
//# sourceMappingURL=index.js.map