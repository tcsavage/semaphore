# Menu

A button that opens a list of commands or options.

**Provide:** `label` (the trigger's text, or its accessible name when `trigger="icon"`), `items`, optional `trigger` (`button` default, with a chevron; `icon` for a quiet, borderless 28px ⋯ button — for per-item actions in cards and rows), `align` (`end` to right-align the popover), `defaultOpen`.
Items: `{label, onSelect?, checked?, shortcut?, hue?, pattern?, symbol?, glyph?, disabled?, danger?, keepOpen?}`, or `{separator: true}`, or `{heading: 'Sort by'}`.

- Keyboard: ↓ / Enter / Space open on the first item, ↑ on the last; ↑ ↓ Home End move; typing a letter jumps; Esc closes and returns focus to the trigger; clicking outside closes.
- `checked` makes an item a checkbox item with a reserved check column — use it for sort and filter choices.
- A category item may carry its `Mark`, `Symbol` or `Glyph` so it matches the rest of the view. Destructive items are `danger`: `red-ink` text and the octagon; put them last, after a separator.
- The popover is the one floating surface: `surface-raised`, `line-strong` border, `radius-lg`, `shadow-pop`.
- Menus hold commands, not navigation or forms.
