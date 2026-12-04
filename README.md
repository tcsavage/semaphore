<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img alt="Semaphore" src="assets/logo-light.svg" width="420">
  </picture>
</p>

Semaphore is the design system I use for my personal projects: dashboards, internal tools and
anything else I build to look at data. Its one aim is **visual clarity and readability**. A
Semaphore page should be readable at a glance, from across the room, on a poor screen, and by
someone who can't tell red from green.

It is built for my own use. You are welcome to read it, borrow from it or install it, but it
changes when my projects need it to, and there are no promises of stability or support.

## Principles

- **Legibility first.** One typeface family,
  [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/), designed so that easily
  confused characters (`I l 1`, `O 0`, `B 8`) look different. Body text is 16px and nothing is
  smaller than 12px. Every text colour meets 4.5:1 contrast in both light and dark themes, and
  every meaningful mark meets 3:1.
- **Colour is signal, never decoration.** The frame, layout and controls are neutral. If a colour
  is on screen, it means something: a category or a status.
- **Say it twice.** Every colour is backed by a pattern, a symbol or a word, so nothing depends on
  colour vision alone.
- **Hazard stripes mean hazard.** Diagonal stripes are kept for warnings and failures, and nothing
  else ever looks like them.
- **Numbers are data.** Figures are set in a monospaced face with tabular numerals, and
  right-aligned in columns.

The logo follows the same rules: the first four category colours, each with its own pattern, and
no diagonals.

The full guidelines are in the [Semaphore design system](https://claude.ai/artifact/FUYJJhpiydWw6qm8H1YRhq)
and in Storybook.

## What's here

| Package | What it is |
| --- | --- |
| [`@tcsavage/semaphore-tokens`](packages/tokens) | Design tokens: TypeScript constants and CSS custom properties, generated from `tokens.json`. |
| [`@tcsavage/semaphore-react`](packages/react) | React components and the encoding grammar. Depends on `@tcsavage/semaphore-tokens`. |
| [`apps/storybook`](apps/storybook) | Storybook: the guidelines, the foundations (colour, type, space, encoding) and stories for every component, with a light / dark / side-by-side theme toolbar. |
| [`apps/demo`](apps/demo) | A demo dashboard that uses every component. Add `?theme=dark` to the URL to force the dark theme. |

## Developing

```sh
pnpm install
pnpm dev        # build the packages, then run the demo app
pnpm storybook  # build the packages, then run Storybook on :6006
pnpm check      # build, typecheck and test everything
```

## Installing

The packages are published to GitHub Packages, which needs a token with `read:packages` even for
public packages. To install the tokens without one, use pnpm to install them from Git, pinned to a
release's tag. Each tag is on a commit that holds the built files, so nothing is built on install:

```json
{
  "devDependencies": {
    "@tcsavage/semaphore-tokens": "github:tcsavage/semaphore#v0.1.1&path:/packages/tokens"
  }
}
```

`v0.1.0` has no built files, so start from `v0.1.1`.

`@tcsavage/semaphore-react` cannot be installed this way yet, because it depends on the tokens
through the workspace.

## Releasing

```sh
pnpm release 0.2.0
```

From `main`, clean and level with `origin`, this sets the version in each package, runs
`pnpm check`, which builds them, and commits to `main`. It then tags `v0.2.0` on a commit of its
own, after `main`'s, that adds each package's built `dist/`, and pushes `main` and the tag
together. `main` never holds built files. Pushing `main` makes the publish workflow publish the
new version to GitHub Packages. If the packages are already at the version, there is nothing to
commit on `main`. Add `--no-push` to push by hand.

## Logo

The logo is in [`assets`](assets), as the mark alone and as the mark with the wordmark, in light
and dark versions. `scripts/logo.py` draws it from the colour tokens, with the wordmark converted
to paths so the SVGs need no fonts. See the script for how to run it.
