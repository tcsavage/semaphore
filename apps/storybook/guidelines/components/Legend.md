# Legend

A row (or column, `vertical`) of category keys, each a `Mark` and a label.

**Provide:** `items: [{label, hue?, pattern?, symbol?, glyph?, neutral?, value?}]`. Items without a `hue` are encoded by position with `encode(i)`; pass `hues={6}` to keep orange and red out of a view. For a legend of a non-colour dimension (symbols, glyphs), set `neutral` on the legend or the item: marks render in `ink`.

- A legend lists categories in their **canonical order** (the fixed order `encode` assigned them), and keeps that order across every chart on the page — even when a chart beside it is sorted by value.
- Put the legend above the chart, left-aligned; label lines directly at their ends when there are ≤ 4 series instead of using a legend.
- `value` renders right-aligned in mono — use it for totals.
