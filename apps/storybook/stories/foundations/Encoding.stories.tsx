import { capacity, encode, encodeUnderline, Mark, PATTERNS, Underline } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

interface Args {
  hues: 6 | 8;
}

const meta: Meta<Args> = {
  title: "Foundations/Encoding grammar",
  args: { hues: 8 },
  argTypes: { hues: { control: "inline-radio", options: [8, 6], description: "6 keeps orange and red out of a view" } },
  parameters: {
    docs: {
      description: {
        component:
          "`encode(i)` maps category *i* to hue `i mod H` and pattern `⌊i / H⌋`, so the same index always looks the same. Past capacity it throws: group the tail into “Other”.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<Args>;

export const Categories: Story = {
  render: ({ hues }) => {
    const n = capacity({ hues });
    return (
      <div
        style={{ display: "grid", gridTemplateColumns: `repeat(${hues}, max-content)`, gap: "var(--space-3) var(--space-4)" }}
      >
        {Array.from({ length: n }, (_, i) => {
          const { hue, pattern } = encode(i, { hues });
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }} title={`${hue} · ${pattern}`}>
              <Mark hue={hue} pattern={pattern} size={24} />
              <span className="data sm-muted">{i}</span>
            </div>
          );
        })}
      </div>
    );
  },
};

export const Patterns: Story = {
  render: () => (
    <div className="sb-row" style={{ gap: "var(--space-5)" }}>
      {PATTERNS.map((p) => (
        <div key={p} className="sb-stack" style={{ gap: "var(--space-1)", alignItems: "center" }}>
          <Mark hue="blue" pattern={p} size={48} />
          <span className="code">{p}</span>
        </div>
      ))}
      <div className="sb-stack" style={{ gap: "var(--space-1)", alignItems: "center" }}>
        <span className="sm-hazard" style={{ width: 48, height: 48, background: "var(--red)", borderRadius: "var(--radius-sm)" }} />
        <span className="code">hazard (reserved)</span>
      </div>
    </div>
  ),
};

export const Underlines: Story = {
  name: "Underline identities",
  render: ({ hues }) => (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${hues}, max-content)`, gap: "var(--space-3) var(--space-5)" }}>
      {Array.from({ length: hues * 4 }, (_, i) => (
        <span key={i} className="body" title={JSON.stringify(encodeUnderline(i, { hues }))}>
          <Underline index={i} hues={hues}>
            Name {i}
          </Underline>
        </span>
      ))}
    </div>
  ),
};
