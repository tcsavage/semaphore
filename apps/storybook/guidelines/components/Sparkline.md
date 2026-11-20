# Sparkline

The shape of a short series — activity, latency, queue depth — drawn as a line, with its last point marked.

**Provide:** `data` (numbers, oldest first), optional `hue` (the series' category; default `ink`), `label` (used in the generated spoken summary: first, last, low, high), `width` / `height` (default 120 × 28), `area` (fills under the line in `{hue}-soft`), `baseline` (a dashed `line-strong` reference), `min` / `max` (fix the scale across sparklines that should be compared), `showValue` and `display`.

- Sparklines show shape, not values: always put the current value beside it (`showValue`) or nearby.
- Sparklines that sit side by side for comparison must share `min` and `max`.
- Line is 1.75px in `{hue}-edge` (≥ 3:1 on every surface, yellow included). Never colour a sparkline by whether it is going up or down.
