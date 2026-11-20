import { radius, spacing, stroke, usage } from "@tcsavage/semaphore-tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { section } from "../guidelines";

const meta: Meta = {
  title: "Foundations/Space and shape",
  parameters: { docs: { description: { component: section("Space, shape and layout") } } },
};
export default meta;
type Story = StoryObj;

function Row({ name, value, children }: { name: string; value: string; children: ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "140px 64px 1fr", gap: "var(--space-3)", alignItems: "center" }}>
      <span className="code">{name}</span>
      <span className="data sm-muted">{value}</span>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
        {children}
        <span className="caption sm-muted">{usage[name as keyof typeof usage]}</span>
      </div>
    </div>
  );
}

export const Spacing: Story = {
  render: () => (
    <div className="sb-stack" style={{ gap: "var(--space-2)" }}>
      {Object.entries(spacing).map(([name, value]) => (
        <Row key={name} name={name} value={value}>
          <div style={{ width: `var(--${name})`, height: 16, background: "var(--ink)", flex: "none" }} />
        </Row>
      ))}
    </div>
  ),
};

export const Radius: Story = {
  render: () => (
    <div className="sb-stack" style={{ gap: "var(--space-3)" }}>
      {Object.entries(radius).map(([name, value]) => (
        <Row key={name} name={name} value={value}>
          <div
            style={{ width: 56, height: 32, flex: "none", borderRadius: `var(--${name})`, background: "var(--surface-raised)", border: "1.5px solid var(--line-strong)" }}
          />
        </Row>
      ))}
    </div>
  ),
};

export const Stroke: Story = {
  render: () => (
    <div className="sb-stack" style={{ gap: "var(--space-3)" }}>
      {Object.entries(stroke).map(([name, value]) => (
        <Row key={name} name={name} value={value}>
          <div style={{ width: 56, flex: "none", borderTop: `var(--${name}) solid var(--ink)` }} />
        </Row>
      ))}
    </div>
  ),
};

export const ShadowAndFocus: Story = {
  name: "Shadow and focus",
  render: () => (
    <div className="sb-row" style={{ gap: "var(--space-6)", alignItems: "flex-start" }}>
      <div
        style={{ width: 200, padding: "var(--space-4)", background: "var(--surface-raised)", border: "1px solid var(--line-strong)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-pop)" }}
      >
        <div className="label">shadow-pop</div>
        <div className="caption sm-muted">{usage["shadow-pop"]}</div>
      </div>
      <div className="sb-stack" style={{ gap: "var(--space-2)" }}>
        <button
          type="button"
          className="sm-btn sm-btn-quiet"
          style={{ boxShadow: "0 0 0 2px var(--surface), 0 0 0 calc(2px + var(--stroke-focus)) var(--focus-ring)" }}
        >
          Focused button
        </button>
        <span className="caption sm-muted">{usage["focus-ring"]}</span>
      </div>
    </div>
  ),
};
