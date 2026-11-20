import { CHANGE, Glyph, HUES, Legend } from "@tcsavage/semaphore-react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { section } from "../guidelines";

const meta: Meta = {
  title: "Foundations/Glyphs",
  parameters: { docs: { description: { component: section("Glyphs") } } },
};
export default meta;
type Story = StoryObj;

const KINDS = [
  ["λ", "function"],
  ["Σ", "sum type"],
  ["Π", "product type"],
  ["∀", "quantified"],
  ["∈", "member"],
] as const;

export const ChangeKinds: Story = {
  name: "Change kinds",
  render: () => (
    <div className="sb-stack">
      <Legend neutral items={Object.values(CHANGE).map((c) => ({ label: c.word, glyph: c.char }))} />
      <div className="sb-row">
        {(Object.keys(CHANGE) as (keyof typeof CHANGE)[]).map((c, i) => (
          <Glyph key={c} change={c} hue={HUES[i]} boxed size="lg" />
        ))}
      </div>
    </div>
  ),
};

export const KindMarkers: Story = {
  name: "Kind markers",
  render: () => (
    <div className="sb-stack">
      <Legend neutral items={KINDS.map(([glyph, label]) => ({ label, glyph }))} />
      <div className="sb-row">
        {KINDS.map(([c, t], i) => (
          <Glyph key={c} char={c} title={t} hue={HUES[i]} size="lg" />
        ))}
      </div>
    </div>
  ),
};

export const Maths: Story = {
  render: () => (
    <div className="sb-stack" style={{ gap: "var(--space-2)" }}>
      <span className="math">∀α. (α → β) → List α → List β</span>
      <span className="math-lg">Γ ⊢ e : τ</span>
    </div>
  ),
};
