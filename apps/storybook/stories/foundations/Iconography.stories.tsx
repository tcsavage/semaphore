import { CATEGORY_SYMBOLS, HUES, SymbolIcon, type SymbolName } from "@tcsavage/semaphore-react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { section } from "../guidelines";

const meta: Meta = {
  title: "Foundations/Iconography",
  parameters: { docs: { description: { component: section("Iconography") } } },
};
export default meta;
type Story = StoryObj;

function Cell({ name, color, glyphColor, size = 24 }: { name: SymbolName; color?: string; glyphColor?: string; size?: number }) {
  return (
    <div className="sb-stack" style={{ gap: "var(--space-1)", alignItems: "center", width: 80 }}>
      <SymbolIcon name={name} size={size} color={color} glyphColor={glyphColor} title={name} />
      <span className="caption sm-muted">{name}</span>
    </div>
  );
}

export const Category: Story = {
  name: "Category symbols",
  render: () => (
    <div className="sb-row">
      {CATEGORY_SYMBOLS.map((s, i) => (
        <Cell key={s} name={s} color={`var(--${HUES[i]}-edge)`} />
      ))}
    </div>
  ),
};

export const StatusSymbols: Story = {
  name: "Status symbols (reserved)",
  render: () => (
    <div className="sb-row">
      <Cell name="ok" color="var(--green)" />
      <Cell name="info" color="var(--blue)" />
      <Cell name="unknown" color="var(--line-strong)" glyphColor="var(--surface-raised)" />
      <Cell name="warn" color="var(--orange)" />
      <Cell name="danger" color="var(--red)" />
    </div>
  ),
};

export const Controls: Story = {
  name: "Control icons (always neutral)",
  render: () => (
    <div className="sb-row" style={{ color: "var(--ink)" }}>
      {(["chevron-down", "chevron-right", "check", "close", "more"] as const).map((s) => (
        <Cell key={s} name={s} />
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  name: "Sizes 12–24",
  render: () => (
    <div className="sb-stack" style={{ gap: "var(--space-3)" }}>
      {[12, 16, 20, 24].map((size) => (
        <div key={size} className="sb-row">
          <span className="data sm-muted" style={{ width: 32 }}>
            {size}
          </span>
          {CATEGORY_SYMBOLS.map((s, i) => (
            <SymbolIcon key={s} name={s} size={size} color={`var(--${HUES[i]}-edge)`} />
          ))}
        </div>
      ))}
    </div>
  ),
};
