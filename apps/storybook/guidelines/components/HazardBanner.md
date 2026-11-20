# HazardBanner

A full-width notice for a live hazard on the page: a strip of hazard tape over a tinted body.

**Provide:** `level` (`danger` or `warn`), `title` (what is wrong, in one line), optional `children` (since when, scope, impact) and `action` (one button, usually a primary “Open runbook”).

- Place it at the top of the dashboard, above the tiles it concerns. At most one danger and one warn banner per page; merge the rest.
- `danger` is announced as an alert, `warn` as a status.
- Remove it when the condition clears — never leave a banner as decoration or as a “note”.
