# Tag

A short label naming a category (a service, a region, a team) on a soft tint of its hue.

**Provide:** `children` (one to three words), optional `hue`, and either `symbol` or `glyph` (a single character such as `λ`). No `hue` gives a neutral tag for non-semantic labels such as versions. `weight` is `fill` (default), `outline`, `underline` or `text` (see Colour weights in the README).

- A tag's hue must match the hue that category has in the charts on the same page.
- `fill` (default) is for the view's primary dimension: `{hue}-ink` on `{hue}-soft`, never white on a fill. Use `outline` when the tag's dimension is secondary in the view, and `text` for a tertiary one.
- Tags are not buttons; for a filter, wrap one in a button with its own focus ring.
