# Button

A command. Neutral by default, because colour is reserved for signals.

**Provide:** `children` (verb first, sentence case: “Export CSV”), `variant` (`primary`, `quiet` default, `danger`), optional `icon` (a category symbol name) and any native button props.

- `primary` is an `ink` fill with `on-ink` text — at most one per view.
- `danger` is for destructive actions: `red-ink` text, `red` border and the octagon. No hazard stripes on buttons.
- Focus is the neutral `focus-ring`; disabled buttons sit on `surface-sunken` with `ink-muted` text.
