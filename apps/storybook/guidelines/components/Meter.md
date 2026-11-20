# Meter

A value against a known maximum — progress, budget used, capacity — as a thin square-ended bar with the value in mono.

**Provide:** `value`, optional `max` (default 100), `hue` (+ `pattern`) when the meter belongs to a category, `label`, `display` (pre-formatted value, default a percentage), `target` (draws an `ink` tick), `size` (`sm` for 4px, default 8px), `hideValue`.

- The fill's hue is the **category** of the thing measured (the project's area), never its health. A meter does not turn red when it is nearly full: say that with a `Status` beside it.
- No hue → an `ink` fill: a neutral quantity.
- The track is `surface-sunken` with a `line` edge; the value sits right-aligned in its own column so stacked meters align.
- Stacked meters must align: set `--sm-meter-label` and `--sm-meter-value` (column widths, e.g. `96px` and `11ch`) on their common container.
- Use a meter only when the maximum is meaningful. For unbounded quantities use `Bars` or a number.
