Semaphore is the visual language for personal dashboards and custom tooling. It is built for reading at a glance and at a distance: one highly legible typeface family, a neutral frame, and colour spent only on things that mean something. Every signal is said twice — in colour, and in a pattern, a symbol or a word — so nothing depends on colour vision, a good monitor or a dark room.

## Principles

1. **Legibility first.** Text is never below `caption` (12px). Body text is 16px. Every text colour meets 4.5:1 on the grounds its token note names, in both themes; every meaningful mark meets 3:1.
2. **Colour is signal, never decoration.** Chrome, layout, controls, focus and selection are neutral. If a hue is on screen, it encodes a category or a status.
3. **Say it twice.** A hue is always backed by a pattern, a symbol, a position or a text label.
4. **Hazard stripes are sacred.** Diagonal stripes (with the warn or danger symbol) mean a hazard, and nothing else ever looks like that. The stripes carry the signal, so red and orange are free to be ordinary category colours.
5. **Numbers are data, not prose.** Figures are set in mono with tabular, slashed-zero numerals and right-aligned in columns.

## The encoding grammar

Rank the dimensions you need to show, then spend channels in this order:

| Priority | Channel | Capacity | Use it for |
| --- | --- | --- | --- |
| 1 | **Hue** (`cat-1` … `cat-8`) | 8 | The most important categorical dimension: service, source, team. |
| 2 | **Pattern** (`solid`, `dots`, `hlines`, `vlines`, `grid`) | 5 | Extending hue past 6/8 categories, or a second dimension on filled marks (e.g. primary vs replica). |
| 3 | **Symbol** (`circle`, `square`, `diamond`, `plus`, `star`, `ring`, `frame`, `bar`) | 8 | A secondary dimension on point marks, legends and tags: role, tier, environment. |
| 3 | **Glyph** (`+ − ~ →`, `λ Σ Π Δ Γ ∈ α β ∀` …) | open | A secondary dimension wherever text flows: change kind, item kind, quantifier. |
| always | **Text label** | ∞ | Direct labels beat legends; legends beat tooltips. |

**More than 8 categories:** don't invent colours. Category *i* gets hue `i mod H` and pattern `⌊i / H⌋` (H = 8; pass `{hues: 6}` to keep orange and red out of a particular view). Call `Semaphore.encode(i)`: it is the bijection {0 … H·5−1} → hues × patterns, so the same index always looks the same. Past 40, group the tail into “Other”.

**Assign hues in slot order.** `cat-1` blue, `cat-2` yellow, `cat-3` purple, `cat-4` green, `cat-5` teal, `cat-6` lime, `cat-7` orange, `cat-8` red. Neighbouring slots are far apart in hue. A red or orange category beside a `danger` or `warn` status is fine: the status is the one with stripes and a symbol.

**Canonical order beats sort order.** Colour is assigned from the canonical, fixed order of a dimension's values, and legends list them in that order. A chart may sort its marks by value, but its marks keep their canonical colours, and it must then be directly labelled.

**Keep encodings stable.** A category keeps its hue, pattern and symbol across every chart, tag and legend on a page — and ideally across tools. Encode from a fixed, sorted list of category keys, not from whatever subset a query returned.

**Quantity is not category.** Show amounts with position and length first (bars from zero, aligned dots). When you must use colour for magnitude (a heatmap), use one hue's `-soft` → fill → `-ink` steps or the neutral ramp; never a red-to-green scale.

## Colour weights

Colour can be applied to an element at three weights, in decreasing salience. Rank the view's dimensions and give each coloured dimension its own weight:

| Weight | What is coloured | Rest of the element | Use for |
| --- | --- | --- | --- |
| `fill` | the ground: `{hue}-soft` (or the solid `{hue}` with a `{hue}-edge` outline for data marks) | `{hue}-ink` text, `{hue}-edge` icon | the **primary** coloured dimension |
| `outline` | the border (`{hue}-edge` at 1.5px) and the icon | `ink` text, no ground | a **secondary** coloured dimension |
| `underline` | a 3px `{hue}-edge` bar under a word | `ink` text, no ground, no border | a **tertiary** dimension of things *named in text* — people, teams, services — so mentions can be matched while scanning; up to 32 with underline styles |
| `text` | the text and icon only (`{hue}-ink`) | no ground, no border | a **tertiary** dimension — keep it to 3–4 well-separated values |

- **Same hue, same weight, same view = one meaning.** If two different things appear in the same hue at the same weight, the view is misusing colour: demote one to the next weight, or carry it by symbol instead. The same hue at *different* weights (a blue-filled “Home” tag beside a blue-outlined “Waiting” badge) is legitimate, because the weight tells the reader which dimension they're looking at.
- **One weight per element.** Never fill an element in one hue and outline it in another. To show two coloured dimensions, use two elements.
- **Underline is for words only:** `Underline` and `Tag`. Statuses, glyphs and data marks never take it (a status asking for it gets `outline`).
- **Underline vs text.** Both are tertiary. Prefer `underline` for identities in running text (the words stay `ink`, so nothing loses legibility); use `text` for short markers and glyphs. Underlines are never applied to links, which stay a thin neutral underline.
- **Defaults:** `Tag` is `fill` (categories are usually primary); `Status` is `outline` (status usually sits beside a category); `Glyph` is `text`. Override with `weight` when the view's ranking differs — on a service health board, status is primary and takes `fill`.
- **Hazards never drop to `text`.** `warn` and `danger` keep at least the striped tab, the border and their symbol.
- Every weight meets contrast in both themes: `{hue}` borders and icons ≥ 3:1, `{hue}-ink` and `ink` text ≥ 4.5:1 on `surface`, `surface-raised`, `surface-sunken` and `{hue}-soft`.

## Glyphs

A glyph is a single text character used as a symbol, set bold in a fixed-width cell (`Glyph`, styles `glyph` and `glyph-lg`). Glyphs are part of the symbol channel: they carry a secondary dimension, and colour stays free for the primary one.

- **Change kind is a glyph, never a colour.** `+` added, `−` removed (U+2212 minus sign, not a hyphen), `~` changed, `→` renamed. In a diff, colour means what the view's primary dimension means — module, owner, area — so a yellow `−` is “removed, in the type checker”. Don't colour added lines green or removed lines red. Use `ChangeList` and `DiffHunk`.
- **Maths and Greek characters** (λ Σ Π Δ Γ ∈ α β ∀ …) mark kinds of thing: λ function, Σ sum type, Π product type, ∀ quantified. Set formulas and signatures in the `math` style; set single markers with `Glyph`.
- **Colour a glyph with `{hue}-ink`, never a raw fill.** `{hue}-ink` holds ≥ 4.5:1 on `surface`, `surface-raised`, `surface-sunken` and `{hue}-soft` in both themes.
- **Every glyph has a spoken name** (`title`) and appears in a legend the first time it's used in a view.
- **One meaning per glyph per view.** Choose glyphs from distinct shape families so they stay apart at 14px: λ, Σ, ∀ and ∈ yes; α next to a, or Π next to n, no.
- Atkinson Hyperlegible has `+ − ~ ¬ × ÷` but no Greek letters and no maths operators. Every font stack falls back to Noto Sans Math, which `bundle.css` loads, so all of these characters render in one consistent face.

## Hazard and status

Status lives only in `Status`, `HazardBanner` and the `danger` button. Each level has a fixed hue, symbol and word; its colour weight follows the view (see Colour weights):

| Level | Hue | Symbol | Hazard stripes |
| --- | --- | --- | --- |
| `ok` | `green` | circle + check | no |
| `info` | `blue` | circle + i | no |
| `unknown` | neutral (`line-strong`) | circle + ? | no |
| `warn` | `orange` | triangle + ! | **yes** |
| `danger` | `red` | octagon + ! | **yes** |

- Hazard stripes are `red` or `orange` alternating with `hazard-band` at 45°, repeating every `hazard-pitch`. Use the `.sm-hazard` class or the `Patterns/hazard.svg` tile; never draw them in any other colour and never as ornament.
- Because diagonals mean hazard, category patterns are horizontal, vertical, dotted or grid only. Because triangles and octagons mean hazard, no category symbol uses them.
- `ok` and `danger` are told apart by symbol and stripes as well as hue, so red–green colour blindness cannot confuse them.
- Red and orange as categories never take stripes or the triangle/octagon. Stripes without a status are never allowed, even on a red or orange category.
- Deltas are not statuses. A number going down is shown with ▼ in `ink`; whether that is good is stated with a `Status`.
- Missing data is `unknown` (neutral), never `danger`.

## Colour

- **Neutrals** frame everything: `surface` (page), `surface-raised` (tiles), `surface-sunken` (wells, inputs, zebra rows), `line` (hairlines), `line-strong` (control borders, axes), `ink` (text), `ink-muted` (labels, units, ticks), `selection` (hovered/selected rows). They carry a barely-there cool cast and no meaning.
- **Each hue is a triplet.** `{hue}` is the fill for marks; `{hue}-soft` is a tint for tag and banner grounds; `{hue}-ink` is text in that hue on `surface`, `surface-raised` or `{hue}-soft`.
- **Text on a fill is always `on-fill`.** Every fill is ≥ 4.5:1 against `on-fill`, so one dark ink works on every hue in both themes. Seven fills sit in one luminance band (≥ 3:1 against the surfaces), so no hue looks heavier than another.
- **Yellow is vivid, so it has an edge.** The `yellow` fill is bright in both themes, which puts it below 3:1 on light grounds. Every hue has a `{hue}-edge` token: draw lines, outlines, borders and small icons in `{hue}-edge`, and give filled areas a 1px `{hue}-edge` outline. For seven hues the edge equals the fill; for yellow in the light theme it is a darker ochre, so yellow shapes stay ≥ 3:1. Components do this for you.
- Patterns are drawn in `pattern-ink` on top of a fill; the hazard band is `hazard-band`. Both alias `on-fill`.
- Use `cat-N` and `status-*` aliases in code that assigns meaning; use the raw hue names only in this system's own primitives.
- Light is the first theme; dark is a full theme, not an inversion: fills are lighter, tints are deep, and `on-fill` stays dark.

## Typography

- One family for words: **Atkinson Hyperlegible Next** (`--font-sans`), designed by the Braille Institute so that easily confused characters (I l 1, O 0, B 8) differ. Its mono sibling, **Atkinson Hyperlegible Mono** (`--font-mono`), sets all numbers and code. Both load from Google Fonts (`components/bundle.css` imports them). **Noto Sans Math** (`--font-math`) is the fallback in every stack for Greek and maths characters, and the face for the `math` and `math-lg` styles.
- Text styles: `display` (one per page), `title`, `heading` (tile titles), `subheading` (group and table headers), `body`, `body-dense` (tables and lists), `label` (metric labels, tags, legends), `caption` (timestamps, ticks — the floor).
- Data styles: `metric-xl` (a tile's headline number), `metric`, `data` (table figures), `code`.
- Glyph styles: `glyph` (14px bold, beside `body-dense`/`data`), `glyph-lg` (20px bold). Math styles: `math` (inline formulas, signatures), `math-lg` (a displayed formula).
- Sentence case everywhere. No all-caps labels: they are harder to read at small sizes.
- Units sit beside the number in `ink-muted`, a thin gap apart: `312 ms`, `0.04 %`. Thousands separators always; fixed decimals within a column.

## Space, shape and layout

- 4px grid: `space-1` (4) to `space-8` (64). Tiles pad `space-4`, gap `space-4`; the page gutter is `space-6`.
- Tiles are `surface-raised` with a `stroke-hair` `line` border and `radius-md`. No shadows on anything that doesn't float; `shadow-pop` is for menus, popovers and tooltips only.
- Chart marks are square (`radius-none`); swatches and tags `radius-sm`; buttons and inputs `radius-md`.
- Gridlines are `line` at `stroke-hair`; axes `line-strong`; series lines `stroke-strong`.
- Focus: a 2px `focus-ring` (neutral `ink`) outside a 2px gap in the page colour, on every interactive element, in both themes.

## Iconography

- The only icons are the `Symbol` set — 8 category shapes and 5 status shapes on a 16-unit grid, as SVG in `assets/Symbols` and as paths in `Semaphore.SYMBOLS`, sizes 12, 16, 20, 24 — and text `Glyph`s (see Glyphs).
- **Control icons** — `chevron-down`, `chevron-right`, `check`, `close`, `more` — are 1.75px strokes on the same grid, in `assets/Controls`. They operate the interface and carry no data, so they are always neutral (`ink` or `ink-muted`), never coloured.
- Category shapes are filled silhouettes so they survive 12px; at 12px prefer circle, square, diamond and bar over the hollow ring and frame.
- No emoji, no icon fonts, no decorative illustration.

## Diagrams

Diagrams use the same grammar with SVG classes (`sm-dg-*`, see the Diagram card): **colour** is the diagram's primary dimension at fill weight, **ground** is ownership (external things are unfilled, with a dashed border), **shape** is kind (code, store), **numbered neutral badges** give order, **edges** take the hue of their flow, and a **striped frame** marks a hazard without changing the node's colour. Annotations are neutral. Every node's detail must be reachable by focus or click, not only by hover.

## Components at a glance

- **Data marks:** `Mark`, `Bars` (categorical comparison), `Meter` (value against a maximum), `Sparkline` (shape of a short series), `Stat` (a KPI tile). A data mark's hue is the category of the thing measured, never its health.
- **Containers:** `Card` (one thing's tile; neutral chrome, never tinted), `List` (rows with leading/trailing slots), `Disclosure` (show/hide a region).
- **Labels and signals:** `Tag`, `Status`, `HazardBanner`, `Glyph`, `Legend`, `Underline` (identity on names).
- **Commands:** `Button`, `Menu` (the one floating surface).
- **Changes:** `ChangeList`, `DiffHunk`.
- **Diagrams:** `sm-dg-*` SVG classes and `sm-hue-*` utility classes (CSS only).

## Writing

- Plain, specific nouns: “Queue depth by worker”, not “Insights”.
- Say what and since when: “Search cluster is down — 3 of 3 nodes unreachable since 09:12 UTC.”
- Timestamps: absolute `HH:mm` UTC in detail, relative (“2 min ago”) in captions.
- Buttons: verb first, sentence case: “Export CSV”, “Drain node”.

## Using it

- Load `tokens.css` and `components/bundle.css`, then React 18 and `components/bundle.js`; components are on `window.Semaphore`.
- Set `data-theme="light"` or `data-theme="dark"` on `<html>` (light is the default).
- In non-React tools, reuse the CSS alone: `.sm-pat-*` and `.sm-hazard` classes over a `background-color: var(--{hue})`, plus the SVGs in `assets/Symbols` and `assets/Patterns`.
- In matplotlib, Vega or D3, take colours from `tokens.json` in `cat-N` order and map patterns to hatches (`''`, `'..'`, `'--'`, `'||'`, `'++'`); never `'//'` or `'\\'`.
