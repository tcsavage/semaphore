# Semaphore

Packages for the [Semaphore design system](https://claude.ai/artifact/FUYJJhpiydWw6qm8H1YRhq).

| Package | What |
| --- | --- |
| [`@semaphore/tokens`](packages/tokens) | Design tokens only: TypeScript constants and CSS custom properties, generated from `tokens.json`. |
| [`@semaphore/react`](packages/react) | React components and the encoding grammar. Depends on `@semaphore/tokens`. |

```sh
pnpm install
pnpm check   # build, typecheck and test both packages
```
