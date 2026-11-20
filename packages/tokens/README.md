# @tcsavage/semaphore-tokens

Design tokens for Semaphore, generated from `tokens.json` (copied from the [Semaphore design system](https://claude.ai/artifact/FUYJJhpiydWw6qm8H1YRhq)).

## CSS

```ts
import "@tcsavage/semaphore-tokens/fonts.css";      // optional: Atkinson Hyperlegible Next/Mono + Noto Sans Math from Google Fonts
import "@tcsavage/semaphore-tokens/tokens.css";     // custom properties
import "@tcsavage/semaphore-tokens/typography.css"; // .display, .title, .heading, .body, .label, .metric-xl, .data, .glyph, .math …
```

Light is the default (`:root`). Set `data-theme="dark"` on `<html>` (or any subtree) for dark. Aliases such as `--cat-1` and `--focus-ring` stay `var()` references, so they follow the theme.

## TypeScript

```ts
import { color, colorValue, cssVar, hues, spacing, textStyles, type Hue } from "@tcsavage/semaphore-tokens";

colorValue("cat-1", "dark");   // "#559df7" — aliases resolved, for canvas / D3 / charts
cssVar("surface-raised");      // "var(--surface-raised)" — for inline styles that follow the theme
hues;                          // ["blue", "yellow", "purple", …] in category-slot order
spacing["space-4"];            // "16px"
```

Exports: `themes`, `color` (by theme), `colorAliases`, `hues`, `fontFamily`, `textStyles`, `spacing`, `radius`, `shadow` (by theme), `stroke`, `pattern`, `usage` (each token's usage note), plus types (`ColorToken`, `Hue`, `TokenName`, …). The raw source is at `@tcsavage/semaphore-tokens/tokens.json`.

## Changing tokens

Edit `tokens.json`, then `pnpm build`. `scripts/build.ts` resolves aliases, rejects duplicates and cycles, and writes `src/generated.ts` and `dist/*.css`. The tests check the contrast ratios the design system promises.
