import { Glyph, HUES } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { hueArg, weightArg } from "../args";

const meta: Meta<typeof Glyph> = {
  title: "Components/Labels and signals/Glyph",
  component: Glyph,
  args: { change: "add", hue: "blue" },
  argTypes: {
    change: { control: "inline-radio", options: ["add", "remove", "change", "rename"] },
    hue: hueArg,
    weight: weightArg,
    size: { control: "inline-radio", options: ["md", "lg"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "One character used as a symbol. Change kind is the glyph, never a colour: colour on a glyph means the item's category. Give `char` glyphs a `title`.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Glyph>;

export const Default: Story = {};

export const Boxed: Story = { args: { change: "change", hue: "yellow", boxed: true } };

export const Character: Story = { args: { change: undefined, char: "λ", title: "function", hue: "teal", size: "lg" } };

export const ChangeKinds: Story = {
  name: "Change kinds × weights",
  render: () => (
    <div className="sb-stack" style={{ gap: "var(--space-3)" }}>
      {(["text", "fill", "outline"] as const).map((w) => (
        <div key={w} className="sb-row">
          <span className="label sm-muted" style={{ width: 80 }}>
            {w}
          </span>
          {(["add", "remove", "change", "rename"] as const).map((c, i) => (
            <Glyph key={c} change={c} hue={HUES[i]} weight={w} />
          ))}
          {(["add", "remove", "change", "rename"] as const).map((c) => (
            <Glyph key={`n-${c}`} change={c} weight={w} />
          ))}
        </div>
      ))}
    </div>
  ),
};

export const Maths: Story = {
  render: () => (
    <div className="sb-stack" style={{ gap: "var(--space-3)" }}>
      <div className="sb-row">
        {[
          ["λ", "function"],
          ["Σ", "sum type"],
          ["Π", "product type"],
          ["∀", "quantified"],
          ["∈", "member"],
          ["Δ", "change"],
        ].map(([c, t], i) => (
          <Glyph key={c} char={c} title={t} hue={HUES[i]} size="lg" />
        ))}
      </div>
      <span className="math">∀α. (α → β) → List α → List β</span>
      <span className="math-lg">Γ ⊢ e : τ</span>
    </div>
  ),
};
