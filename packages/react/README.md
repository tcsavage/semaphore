# @semaphore/react

React components for Semaphore, ported from the [Semaphore design system](https://claude.ai/artifact/FUYJJhpiydWw6qm8H1YRhq) bundle. Usage guidelines for each component live there.

```ts
import "@semaphore/tokens/fonts.css";
import "@semaphore/tokens/tokens.css";
import "@semaphore/tokens/typography.css";
import "@semaphore/react/styles.css";

import { Bars, Stat, Status, encode } from "@semaphore/react";
```

| Group | Components |
| --- | --- |
| Data marks | `Mark`, `Bars`, `Meter`, `Sparkline`, `Stat` |
| Containers | `Card`, `List`, `Disclosure` |
| Labels and signals | `Tag`, `Status`, `HazardBanner`, `Glyph`, `Legend`, `Underline`, `Symbol` (also exported as `SymbolIcon`) |
| Commands | `Button`, `Menu` |
| Changes | `ChangeList`, `DiffHunk` |

The encoding grammar is exported without React too: `encode`, `encodeUnderline`, `capacity`, `HUES`, `SAFE_HUES`, `PATTERNS`, `CATEGORY_SYMBOLS`, `STATUS`, `CHANGE`, `WEIGHTS`, `UNDERLINES`, `SYMBOLS`.

`styles.css` also works without React: `.sm-pat-*`, `.sm-hazard`, `.sm-hue-*`, `.sm-u` and the `.sm-dg-*` SVG diagram classes.

Requires React 18 or later.
