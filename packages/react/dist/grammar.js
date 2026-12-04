// The encoding grammar: how a category index, a status or a change becomes a visual encoding.
// Pure data and functions, no React — usable from D3, canvas or server code too.
import { hues } from "@tcsavage/semaphore-tokens";
/** Hues in category-slot order (cat-1 … cat-8). */
export const HUES = hues;
/** The first six hues: keeps orange and red out of a view. */
export const SAFE_HUES = HUES.slice(0, 6);
export const PATTERNS = ["solid", "dots", "hlines", "vlines", "grid"];
export const CATEGORY_SYMBOLS = [
    "circle",
    "square",
    "diamond",
    "plus",
    "star",
    "ring",
    "frame",
    "bar",
];
export const STATUS = {
    ok: { hue: "green", symbol: "ok", word: "OK" },
    info: { hue: "blue", symbol: "info", word: "Info" },
    warn: { hue: "orange", symbol: "warn", word: "Warning", hazard: true },
    danger: { hue: "red", symbol: "danger", word: "Danger", hazard: true },
    unknown: { hue: null, symbol: "unknown", word: "Unknown" },
};
export const CHANGE = {
    add: { char: "+", word: "added" },
    remove: { char: "−", word: "removed" }, // U+2212 MINUS SIGN, same width as +
    change: { char: "~", word: "changed" },
    rename: { char: "→", word: "renamed" },
};
export const WEIGHTS = ["fill", "outline", "underline", "text"];
export const UNDERLINES = ["solid", "double", "dashed", "dotted"];
function huesFor(opts) {
    return opts && (opts.hues === 6 || opts.hazardFree === true) ? SAFE_HUES : HUES;
}
/**
 * Category index → visual encoding: i ↦ (HUES[i mod H], PATTERNS[⌊i / H⌋]).
 * Throws past capacity on purpose: group the tail into "Other".
 */
export function encode(i, opts) {
    const hs = huesFor(opts);
    const p = Math.floor(i / hs.length);
    if (p >= PATTERNS.length)
        throw new Error(`Semaphore.encode: more than ${hs.length * PATTERNS.length} categories — group the tail into 'Other'.`);
    return { hue: hs[i % hs.length], pattern: PATTERNS[p] };
}
/** Identity → underline encoding: i ↦ (HUES[i mod H], UNDERLINES[⌊i / H⌋]). Capacity H × 4. */
export function encodeUnderline(i, opts) {
    const hs = huesFor(opts);
    const s = Math.floor(i / hs.length);
    if (s >= UNDERLINES.length)
        throw new Error(`Semaphore.encodeUnderline: more than ${hs.length * UNDERLINES.length} identities.`);
    return { hue: hs[i % hs.length], style: UNDERLINES[s] };
}
/** How many categories `encode` can tell apart. */
export function capacity(opts) {
    return huesFor(opts).length * PATTERNS.length;
}
//# sourceMappingURL=grammar.js.map