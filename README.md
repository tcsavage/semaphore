# Semaphore

Packages for the [Semaphore design system](https://claude.ai/artifact/FUYJJhpiydWw6qm8H1YRhq).

| Package | What |
| --- | --- |
| [`@semaphore/tokens`](packages/tokens) | Design tokens only: TypeScript constants and CSS custom properties, generated from `tokens.json`. |
| [`@semaphore/react`](packages/react) | React components and the encoding grammar. Depends on `@semaphore/tokens`. |
| [`apps/demo`](apps/demo) | A Vite demo dashboard using every component. `?theme=dark` forces a theme. |

```sh
pnpm install
pnpm dev     # build the packages, then run the demo app
pnpm check   # build, typecheck and test everything
```
