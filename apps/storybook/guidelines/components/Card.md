# Card

A bordered tile that groups one thing's information: a project, a service, a metric group.

**Provide:** `title`, optional `subtitle`, `meta` (usually a `Status`), `actions` (usually an icon `Menu`), `children` (the body), `footer` (due date, sparkline…), `dense`, `selected`, and `onClick` or `href` to make the whole card a button or link.

- Chrome is neutral: `surface-raised`, `line` border, `radius-md`, no shadow. **Never tint or colour-border a card by category or status** — put a `Tag`, `Mark` or `Status` inside it.
- Selected = a 2px `ink` border. Hover on an interactive card = `line-strong` border.
- An interactive card holds no other interactive elements (a button inside a button). If the card needs actions, keep the card static and put a `Menu` in `actions`.
- The header is title · meta · actions on one row; when the card is narrower than 340px, meta drops to its own row under the title so titles don't wrap into a column.
- Titles are `subheading` (16px bold) and sentence case; the footer is caption-sized `ink-muted`.
