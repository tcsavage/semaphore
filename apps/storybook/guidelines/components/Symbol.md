# Symbol

A 16-unit shape that carries a category or a status without relying on colour.

**Provide:** `name` (one of `CATEGORY_SYMBOLS` — circle, square, diamond, plus, star, ring, frame, bar — or a status: ok, info, unknown, warn, danger), optional `size` (12, 16, 20 or 24), `color` (a CSS colour, default `currentColor`), `glyphColor` (status glyph, default `on-fill`) and `title` when the symbol stands alone and must be announced.

- Category symbols are the **tertiary** channel: use them for a second categorical dimension (role, tier, environment) after hue and pattern are spent or already taken.
- Status symbols are **reserved**. Triangle = warning, octagon = danger, circle-with-glyph = ok / info / unknown. Never use a triangle or octagon as a category.
- Size 12 is the floor; at 12 use the solid shapes (circle, square, diamond, bar), not ring or frame.
- Don't use emoji or icon-font glyphs in place of these.
