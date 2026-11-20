# DiffHunk

A block of diff lines with old/new line numbers and a gutter glyph. Change kind is carried by the glyph and the text tone, never by red/green rows.

**Provide:** `lines: [{change?: 'add' | 'remove', old?, new?, text}]` (no `change` = context), optional `header` (the `@@ … @@` line) and `hue` — the category of the file the hunk belongs to.

- Added lines sit on the file's `{hue}-soft` tint (or `selection` with no hue) in `ink`; removed lines sit on `surface-sunken` in `ink-muted`; context lines are plain. Add, remove and context therefore also differ in lightness, so the glyph is never the only cue.
- Gutter glyphs use `{hue}-ink`.
- Keep line text in the `code` style, unwrapped, scrolling horizontally. Never reflow code.
