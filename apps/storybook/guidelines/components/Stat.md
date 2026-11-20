# Stat

A KPI tile: label, one big number in mono, an optional unit, delta and status.

**Provide:** `label`, `value` (pre-formatted string), optional `unit`, `delta` (number), `deltaUnit`, `deltaLabel`, `status` (a `Status` level) and `hue`/`symbol`/`pattern` when the number belongs to a category shown elsewhere.

- The delta is **neutral ink with an arrow**: direction is not judgement. Whether a change is good is said by `status`, never by turning the delta red or green.
- Format numbers before passing them (thousands separators, fixed decimals); units go in `unit`, not in `value`.
- Tiles are bordered with `line` on `surface-raised`; no shadows.
