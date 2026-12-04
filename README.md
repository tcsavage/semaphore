# Semaphore

Packages for the [Semaphore design system](https://claude.ai/artifact/FUYJJhpiydWw6qm8H1YRhq).

| Package | What |
| --- | --- |
| [`@tcsavage/semaphore-tokens`](packages/tokens) | Design tokens only: TypeScript constants and CSS custom properties, generated from `tokens.json`. |
| [`@tcsavage/semaphore-react`](packages/react) | React components and the encoding grammar. Depends on `@tcsavage/semaphore-tokens`. |
| [`apps/storybook`](apps/storybook) | Storybook: foundations (colour, type, space, encoding) and stories for every component, with a light / dark / side-by-side theme toolbar. |
| [`apps/demo`](apps/demo) | A Vite demo dashboard using every component. `?theme=dark` forces a theme. |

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
