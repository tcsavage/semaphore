import { color, hues, usage, type ColorToken } from "@tcsavage/semaphore-tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { section } from "../guidelines";

const meta: Meta = {
  title: "Foundations/Colour",
  parameters: { docs: { description: { component: `${section("Colour")}\n\n## Colour weights\n\n${section("Colour weights")}` } } },
};
export default meta;
type Story = StoryObj;

const swatch = (token: string, extra?: CSSProperties): CSSProperties => ({
  width: 48,
  height: 32,
  borderRadius: "var(--radius-sm)",
  background: `var(--${token})`,
  boxShadow: "inset 0 0 0 1px var(--line)",
  flex: "none",
  ...extra,
});

function TokenRow({ name }: { name: ColorToken }) {
  return (
    <tr>
      <td style={{ padding: "8px 12px 8px 0" }}>
        <div style={swatch(name)} />
      </td>
      <td className="code" style={{ padding: "8px 12px", whiteSpace: "nowrap" }}>
        {name}
      </td>
      <td className="data sm-muted" style={{ padding: "8px 12px", whiteSpace: "nowrap" }}>
        {color.light[name]} · {color.dark[name]}
      </td>
      <td className="body-dense" style={{ padding: "8px 0 8px 12px" }}>
        {usage[name]}
      </td>
    </tr>
  );
}

function TokenTable({ names }: { names: ColorToken[] }) {
  return (
    <table style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr className="label sm-muted" style={{ textAlign: "left" }}>
          <th />
          <th style={{ padding: "0 12px" }}>Token</th>
          <th style={{ padding: "0 12px" }}>Light · dark</th>
          <th style={{ padding: "0 12px" }}>Usage</th>
        </tr>
      </thead>
      <tbody>
        {names.map((n) => (
          <TokenRow key={n} name={n} />
        ))}
      </tbody>
    </table>
  );
}

const all = Object.keys(color.light) as ColorToken[];

export const Neutrals: Story = {
  render: () => (
    <TokenTable
      names={["surface", "surface-raised", "surface-sunken", "line", "line-strong", "ink", "ink-muted", "on-ink", "focus-ring", "selection"]}
    />
  ),
};

export const Hues: Story = {
  name: "Hues (fill, soft, ink, edge)",
  render: () => (
    <div className="sb-stack">
      <p className="body sb-narrow">
        Each hue is a set: <code className="code">{"{hue}"}</code> fills marks,{" "}
        <code className="code">-soft</code> grounds tags and banners, <code className="code">-ink</code> is text, and{" "}
        <code className="code">-edge</code> draws lines and outlines. Text on any fill is <code className="code">on-fill</code>.
      </p>
      <table style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr className="label sm-muted" style={{ textAlign: "left" }}>
            <th style={{ padding: "4px 12px 4px 0" }}>Slot</th>
            <th style={{ padding: "4px 12px" }}>Fill</th>
            <th style={{ padding: "4px 12px" }}>Soft</th>
            <th style={{ padding: "4px 12px" }}>Ink</th>
            <th style={{ padding: "4px 12px" }}>Edge</th>
          </tr>
        </thead>
        <tbody>
          {hues.map((h, i) => (
            <tr key={h}>
              <td className="code" style={{ padding: "6px 12px 6px 0" }}>
                cat-{i + 1} · {h}
              </td>
              <td style={{ padding: "6px 12px" }}>
                <div style={{ ...swatch(h, { boxShadow: `inset 0 0 0 1px var(--${h}-edge)` }), display: "grid", placeItems: "center" }}>
                  <span className="label" style={{ color: "var(--on-fill)" }}>
                    Aa
                  </span>
                </div>
              </td>
              <td style={{ padding: "6px 12px" }}>
                <div style={{ ...swatch(`${h}-soft`), display: "grid", placeItems: "center" }}>
                  <span className="label" style={{ color: `var(--${h}-ink)` }}>
                    Aa
                  </span>
                </div>
              </td>
              <td className="label" style={{ padding: "6px 12px", color: `var(--${h}-ink)` }}>
                {h}-ink
              </td>
              <td style={{ padding: "6px 12px" }}>
                <div style={{ width: 48, height: 0, borderTop: `3px solid var(--${h}-edge)` }} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
};

export const Signals: Story = {
  name: "Inks on fills",
  render: () => <TokenTable names={["on-fill", "pattern-ink", "hazard-band"]} />,
};

export const Aliases: Story = {
  name: "Category and status aliases",
  render: () => <TokenTable names={all.filter((n) => n.startsWith("cat-") || n.startsWith("status-"))} />,
};

export const AllTokens: Story = {
  name: "All tokens",
  render: () => <TokenTable names={all} />,
};
