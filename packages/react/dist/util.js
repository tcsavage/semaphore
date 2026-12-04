import { WEIGHTS } from "./grammar.js";
export function cx(...names) {
    return names.filter(Boolean).join(" ");
}
/** The --h / --h-soft / --h-ink / --h-edge variables the colour-weight classes read. */
export function hueVars(hue) {
    if (!hue)
        return undefined;
    return {
        "--h": `var(--${hue})`,
        "--h-soft": `var(--${hue}-soft)`,
        "--h-ink": `var(--${hue}-ink)`,
        "--h-edge": `var(--${hue}-edge)`,
    };
}
export function weightOf(w, fallback) {
    return w && WEIGHTS.includes(w) ? w : fallback;
}
//# sourceMappingURL=util.js.map