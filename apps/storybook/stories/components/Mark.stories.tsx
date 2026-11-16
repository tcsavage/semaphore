import { CATEGORY_SYMBOLS, HUES, Mark, PATTERNS } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { hueArg, patternArg, symbolArg } from "../args";

const meta: Meta<typeof Mark> = {
  title: "Components/Data marks/Mark",
  component: Mark,
  args: { hue: "blue", pattern: "solid", size: 24 },
  argTypes: { hue: hueArg, pattern: patternArg, symbol: symbolArg },
  parameters: {
    docs: {
      description: {
        component:
          "The swatch for one category: a hue fill with an optional pattern, a hue-coloured symbol, or a glyph. Get hue and pattern from `encode(i)`.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Mark>;

export const Default: Story = {};

export const Patterned: Story = { args: { hue: "yellow", pattern: "dots" } };

export const AsSymbol: Story = { name: "Symbol", args: { symbol: "star", hue: "purple" } };

export const AsGlyph: Story = { name: "Glyph", args: { glyph: "λ", hue: "teal", title: "function" } };

export const Matrix: Story = {
  name: "Hues × patterns",
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: `80px repeat(${PATTERNS.length}, 40px)`, gap: "var(--space-2)", alignItems: "center" }}>
      <span />
      {PATTERNS.map((p) => (
        <span key={p} className="caption sm-muted">
          {p}
        </span>
      ))}
      {HUES.map((h) => [
        <span key={h} className="code">
          {h}
        </span>,
        ...PATTERNS.map((p) => <Mark key={h + p} hue={h} pattern={p} size={24} />),
      ])}
    </div>
  ),
};

export const Symbols: Story = {
  render: () => (
    <div className="sb-row">
      {CATEGORY_SYMBOLS.map((s, i) => (
        <Mark key={s} symbol={s} hue={HUES[i]} size={24} title={s} />
      ))}
    </div>
  ),
};
