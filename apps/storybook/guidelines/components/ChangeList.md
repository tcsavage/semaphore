# ChangeList

A list of changed items — files, modules, records — each with a change glyph, an optional kind glyph and +/− counts.

**Provide:** `items: [{path, change, hue?, kind?, kindLabel?, added?, removed?}]`. `change` is `add`, `remove`, `change` or `rename`; `hue` is the item's category (its module or area, from `encode`); `kind` is a second glyph for what the item is (λ function, Σ type…), with `kindLabel` as its spoken name.

- The change glyph sits in a `fill`-weight cell on the category's `-soft` tint: the category is the list's primary coloured dimension, and change kind is carried by shape.
- Removed items keep their path, set in `ink-muted`. Never strike it through.
- Counts are neutral: `+42 −7` in ink, not green and red.
- Sort by path, or by size of change when the list is a summary. Group by category first when there are more than about 12 items.
