# Glyph

One text character used as a symbol: a change kind (+ − ~ →) or a maths/Greek marker (λ Σ Π Δ Γ ∈ α β ∀), set bold in a fixed-width cell so columns line up.

**Provide:** `change` (`add`, `remove`, `change`, `rename`) **or** `char` (any single character), optional `hue` (colours it `{hue}-ink`; default `ink`), `weight` (`text` default; `fill` = a `{hue}-soft` cell; `outline` = a hue-bordered cell; `boxed` is shorthand for `fill`), `size` (`md` default 14px, `lg` 20px) and `title` — required for `char` glyphs, since “λ” doesn't announce “function”.

- **Change kind is a symbol dimension, not a colour.** `+` added, `−` removed (U+2212 minus, not a hyphen), `~` changed (an ASCII tilde, drawn 1.45× so it matches the weight of + and −), `→` renamed. Colour on a glyph means the item's *category* (module, owner, area) — never “added = green, removed = red”.
- Uncoloured glyphs are `ink`; coloured ones are `{hue}-ink`, which holds ≥ 4.5:1 on `surface`, `surface-raised`, `surface-sunken` and `{hue}-soft` in both themes. Never use a raw fill colour for a glyph under 20px.
- Atkinson Hyperlegible covers `+ − ~ ¬ × ÷` only. Greek and maths characters fall back to Noto Sans Math, which the font stacks include and `bundle.css` loads.
- Give each glyph one meaning per view and show that meaning in a legend (`Legend` items take `glyph`).
- Prefer glyphs from distinct shape families in one view: λ, Σ, ∀ and ∈ read apart at 14px; α beside a and Π beside n do not.
