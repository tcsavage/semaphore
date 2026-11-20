# List

Rows with a leading slot, a title and description, and a trailing slot — agendas, recent items, pickers.

**Provide:** `items: [{key?, leading?, title, description?, trailing?, selected?, disabled?}]`, optional `onSelect(item, index)` (makes rows buttons), `dense` (32px rows; default 44px), `dividers` (default true), `label` (accessible name).

- Leading slot: a time, a `Mark`, a `Glyph` or a `Symbol`. Trailing slot: a count, a value, a `Status`. Leading text is mono `ink-muted`; trailing values are mono and right-aligned.
- Selected rows get the neutral `selection` ground and a check — never a coloured bar on the left.
- Keep titles to one line; put the second fact in `description`.
- Long lists (> 7 rows) in a card: show the first few and put the rest in a `Disclosure`.
