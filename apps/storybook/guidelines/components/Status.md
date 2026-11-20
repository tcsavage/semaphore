# Status

A badge stating the state of a thing — the **only** place status semantics live.

**Provide:** `level` (`ok`, `info`, `unknown`, `warn`, `danger`), optional `weight` (`outline` default, `fill`, `text`) and optional `children` (defaults to OK, Info, Unknown, Warning, Danger). Prefer a specific word: “Healthy”, “Degraded”, “Down”.

- Every status shows a symbol **and** a word, so it reads without colour.
- `warn` and `danger` carry a **striped tab** (`orange`/`red` + `hazard-band` stripes) at their start, with the label on a clean ground and one solid `{hue}-edge` border round both. The stripes are the reserved hazard signal; the text never sits on them. Don't reproduce the tab anywhere else.
- **Weight follows the view's ranking.** `outline` (default: coloured border and symbol, ink text) suits views where status is secondary to a category, e.g. project cards coloured by area. Use `fill` when status is the view's primary dimension (a service health board), and `text` for a tertiary mention. Never show status at the same weight and hue as a category in the same view.
- `warn` and `danger` never go below `outline`: asking for `text` gives `outline`, and the striped tab stays.
- **No underline weight.** Underline is for words — names in text and tags. A status asking for it gets `outline`.
- `unknown` is neutral grey: missing data is not an error.
- Don't put more than one hazard badge in a single row of a table; summarise instead.
