# Diagram

SVG classes for architecture, dataflow and code maps (`class="sm-dg"` on the `<svg>`), styled from the tokens so a diagram matches the rest of the system in both themes. Not a React component: diagrams are hand-placed or generated SVG.

**Provide:** an `<svg class="sm-dg">` whose groups set a hue with `sm-hue-{hue}` (or none for neutral), and use these classes: `sm-dg-node` (+ `sm-dg-ext` for external nodes: unfilled, dashed; draw stores as a cylinder path with `sm-dg-lid`), `sm-dg-name` / `sm-dg-desc` / `sm-dg-role`, `sm-dg-edge` (+ `sm-dg-edge-alt` for conditional paths) with a per-hue `<marker>` whose path is `sm-dg-arrow`, `sm-dg-label`, `sm-dg-step` (a `<g>` of rect + text), `sm-dg-region` + `sm-dg-region-label` + `sm-dg-path`, `sm-dg-note`, `sm-dg-axis` / `sm-dg-axis-line`. Wrap selectable nodes in `<g class="sm-dg-item" tabindex="0" role="button">`; `aria-current="true"` marks the selected one.

- **Colour = the diagram's primary dimension** (concern, team, layer) at fill weight: `{hue}-soft` ground, `{hue}` border, `ink` name, `ink-muted` description. Assign hues from the canonical order with `encode`; red and orange stay out because diagrams of systems usually carry hazards.
- **Ground = ownership:** things in this system are filled (`{hue}-soft`); external things have **no ground** — `surface-raised` with a dashed `{hue}` border — so they recede while still showing their concern. In diagrams the outline weight is reserved for this, so a second coloured dimension goes to symbols or glyphs instead.
- **Shape = kind:** rectangle for code, dashed unfilled rectangle for something external, cylinder for a queue or store; an unfilled `line-strong` region (`sm-dg-region`) for a process or boundary.
- **Edges take the hue of the flow they belong to**, 1.75px, with a matching arrowhead. Dashed = conditional (only on failure, only when…). Neutral `ink-muted` edges are orchestration (runs, starts).
- **Order is a numbered step badge**, neutral: a mono number in an `ink`-bordered square. Never number by colour.
- **Hazard = the striped frame** (`red` / `hazard-band` stripes 5px outside the node) plus the danger symbol and the word “Hazard”. The node keeps its concern colour: being dangerous doesn't change what it is.
- **Roles** (entrypoint, …) are a symbol plus a word above the name, in `ink-muted`. No small caps, nothing under 12px.
- **Annotations are neutral:** a dotted `line-strong` border on `surface-raised` with `ink` text. If an annotation explains a hazard, it carries the danger symbol, not a red box.
- Labels sit on a `surface-raised` halo so they stay legible where they cross lines. Leave at least 80px gutters between columns that carry labelled edges.
- Every node has its detail available without hover: on focus/click, show it in a panel next to the diagram.
