# Disclosure

A button that shows and hides a region — collapsed groups, details, “show query”.

**Provide:** `summary`, `children`, optional `meta` (e.g. a count, mono), `defaultOpen`, or `open` + `onToggle(open)` to control it, and `variant` (`section` for full-width group headers with a top divider; default inline).

- A chevron points right when closed and down when open; it's a neutral control icon, never coloured.
- Summaries name what's inside and how much: “Done this month · 11”.
- Stack sections for an accordion; let several be open at once. Don't hide hazards or blocked items inside a closed disclosure.
