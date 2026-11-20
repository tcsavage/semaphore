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
