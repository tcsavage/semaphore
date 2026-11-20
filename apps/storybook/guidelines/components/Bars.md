# Bars

A horizontal bar list for categorical comparisons, encoded by the full grammar: hue first, then pattern.

**Provide:** `data: [{label, value, display?, hue?, pattern?}]`. Unencoded rows take `encode(i)` by position; pass `hues={6}` to keep orange and red out of a view.

- Sort by value unless the categories have a natural order. Sorting changes position, never colour: each bar keeps the hue its category got from the canonical order, so pass `hue`/`pattern` from that encoding rather than letting `Bars` encode by row. Bars are directly labelled, so a sorted chart needs no legend of its own.
- Bars have square ends (`radius-none`) and start at zero.
- Beyond 40 categories (8 hues × 5 patterns), group the tail into “Other” — `encode` throws past capacity on purpose.
- Values are right-aligned mono (`data` style), in their own column.
