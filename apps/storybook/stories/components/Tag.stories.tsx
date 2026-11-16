import { CATEGORY_SYMBOLS, encode, Tag, WEIGHTS } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { hueArg, SERVICES, symbolArg, weightArg } from "../args";

const meta: Meta<typeof Tag> = {
  title: "Components/Labels and signals/Tag",
  component: Tag,
  args: { children: "api", hue: "blue", symbol: "circle", weight: "fill" },
  argTypes: { hue: hueArg, symbol: symbolArg, weight: weightArg },
  parameters: {
    docs: {
      description: {
        component:
          "A short label naming a category. `fill` (default) is for the view's primary dimension; `outline`, `underline` and `text` for lesser ones. No hue gives a neutral tag.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Tag>;

export const Default: Story = {};

export const Neutral: Story = { args: { hue: undefined, symbol: undefined, children: "v1.4.2" } };

export const WithGlyph: Story = { args: { symbol: undefined, glyph: "λ", hue: "teal", children: "function" } };

export const Weights: Story = {
  render: () => (
    <div className="sb-stack" style={{ gap: "var(--space-3)" }}>
      {WEIGHTS.map((w) => (
        <div key={w} className="sb-row">
          <span className="label sm-muted" style={{ width: 80 }}>
            {w}
          </span>
          {SERVICES.slice(0, 5).map((s, i) => (
            <Tag key={s} weight={w} symbol={CATEGORY_SYMBOLS[i]} {...encode(i)}>
              {s}
            </Tag>
          ))}
        </div>
      ))}
    </div>
  ),
};
