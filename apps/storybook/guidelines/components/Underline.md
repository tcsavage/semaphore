# Underline

A word or name that carries a colour identity through a thick coloured underline, so related mentions can be matched while scanning — while the text itself stays `ink` and fully legible.

**Provide:** `children` (the name), and either `index` (the identity's position in a fixed, canonical list — encoded with `encodeUnderline`) or an explicit `hue` + `style` (`solid`, `double`, `dashed`, `dotted`). Optional `title`. Plain HTML: `<span class="sm-u sm-hue-purple">Renzo</span>`, adding `sm-u-double` / `sm-u-dashed` / `sm-u-dotted` for the style.

- **It's the underline weight:** a 3px `{hue}-edge` bar 4px under the text. Use it for identities that appear inside running text and lists — people, teams, services named in prose — where a swatch would interrupt the reading.
- **Hue first, then style.** Identity *i* gets hue `i mod 8` and style `⌊i / 8⌋`: 32 identities. Wavy is never used (it reads as a spelling error).
- **Stable assignment.** Encode from a persistent registry in order of first appearance, not from an alphabetical list of whoever is on screen, so a person keeps their colour when someone new arrives.
- **Every mention, same mark.** Underline a name everywhere it appears in the view, or nowhere: a partial set breaks the scan.
- **Never on links**, and never on an element already coloured at another weight. Links are a 1px neutral underline; if a name is also a link, make the link something else (an icon or a separate “Slack” chip).
- The name is the identity, so no legend is needed — the colour only helps correlation. It must never be the only way to tell two things apart.
