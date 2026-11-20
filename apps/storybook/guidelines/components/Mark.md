# Mark

The swatch for one category: a hue fill, optionally overlaid with a pattern, or a hue-coloured symbol.

**Provide:** `hue` (one of the 8 hue token names), `pattern` (solid, dots, hlines, vlines, grid) **or** `symbol`, `size` (default 16), and `title` when it appears without a text label.

- Get `hue` and `pattern` from `Semaphore.encode(i)` rather than choosing by hand, so category 7 looks the same in every view.
- Swatches carry a 1px `{hue}-edge` outline (invisible except for yellow on light grounds).
- Patterns are drawn in `pattern-ink` over the fill. Never draw a pattern on a neutral or on a soft tint.
- Diagonal patterns do not exist here: diagonals mean hazard.
