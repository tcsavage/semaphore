# Guidelines

Exact copies of the guideline text from the [Semaphore design system](https://claude.ai/artifact/FUYJJhpiydWw6qm8H1YRhq) (version `1794867543-470a`, copied 2026-11-16):

| Here | In the design system |
| --- | --- |
| `brand-book.md` | `project/README.md` |
| `components/<Name>.md` | `project/components/<Name>/README.md` |
| `components/Diagram.preview.svg` | the `<svg>` from `project/components/Diagram/preview.html` |

Don't edit these files: change the design system, then copy them again. `stories/guidelines.ts` reads them into the docs pages and rewrites the few references that only apply to the design system's own bundle (`bundle.css`, `Semaphore.encode`) to point at the packages instead.
