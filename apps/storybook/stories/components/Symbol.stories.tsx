import { CATEGORY_SYMBOLS, HUES, SymbolIcon, SYMBOLS, type SymbolName } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof SymbolIcon> = {
  title: "Components/Labels and signals/Symbol",
  // Exported from @semaphore/react as both Symbol and SymbolIcon.
  component: SymbolIcon,
  args: { name: "star", size: 24, color: "var(--purple-edge)", title: "star" },
  argTypes: {
    name: { control: "select", options: Object.keys(SYMBOLS) },
    size: { control: "inline-radio", options: [12, 16, 20, 24] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "16-unit shapes. Category symbols are a secondary channel; status shapes (triangle, octagon, circle-with-glyph) are reserved; control icons are always neutral.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof SymbolIcon>;

export const Default: Story = {};

function Labelled({ name, color, glyphColor }: { name: SymbolName; color?: string; glyphColor?: string }) {
  return (
    <div className="sb-stack" style={{ gap: "var(--space-1)", alignItems: "center", width: 72 }}>
      <SymbolIcon name={name} size={24} color={color} glyphColor={glyphColor} title={name} />
      <span className="caption sm-muted">{name}</span>
    </div>
  );
}

export const FullSet: Story = {
  name: "The set",
  render: () => (
    <div className="sb-stack">
      <div className="sb-row">
        {CATEGORY_SYMBOLS.map((s, i) => (
          <Labelled key={s} name={s} color={`var(--${HUES[i]}-edge)`} />
        ))}
      </div>
      <div className="sb-row">
        <Labelled name="ok" color="var(--green)" />
        <Labelled name="info" color="var(--blue)" />
        <Labelled name="unknown" color="var(--line-strong)" glyphColor="var(--surface-raised)" />
        <Labelled name="warn" color="var(--orange)" />
        <Labelled name="danger" color="var(--red)" />
      </div>
      <div className="sb-row" style={{ color: "var(--ink)" }}>
        {(["chevron-down", "chevron-right", "check", "close", "more"] as const).map((s) => (
          <Labelled key={s} name={s} />
        ))}
      </div>
    </div>
  ),
};
