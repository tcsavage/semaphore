import { fontFamily, textStyles } from "@semaphore/tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
  title: "Foundations/Typography",
  parameters: {
    docs: {
      description: {
        component:
          "Atkinson Hyperlegible Next for words, Atkinson Hyperlegible Mono for numbers and code, Noto Sans Math for Greek and maths. Each style is a class in `@semaphore/tokens/typography.css`.",
      },
    },
  },
};
export default meta;
type Story = StoryObj;

const groups = [...new Set(Object.values(textStyles).map((s) => s.group))];

export const TextStyles: Story = {
  name: "Text styles",
  render: () => (
    <div className="sb-stack">
      {groups.map((group) => (
        <section key={group} className="sb-stack" style={{ gap: "var(--space-3)" }}>
          <h2 className="heading" style={{ margin: 0 }}>
            {group}
          </h2>
          {Object.entries(textStyles)
            .filter(([, s]) => s.group === group)
            .map(([name, s]) => (
              <div
                key={name}
                style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "var(--space-4)", alignItems: "baseline", borderTop: "1px solid var(--line)", paddingTop: "var(--space-3)" }}
              >
                <div>
                  <div className="code">.{name}</div>
                  <div className="caption sm-muted">
                    {s.fontSize}/{s.lineHeight} · {s.fontWeight} · {s.family}
                  </div>
                </div>
                <div>
                  <div className={name}>{s.sample}</div>
                  <div className="caption sm-muted">{s.usage}</div>
                </div>
              </div>
            ))}
        </section>
      ))}
    </div>
  ),
};

export const Families: Story = {
  render: () => (
    <div className="sb-stack">
      {Object.entries(fontFamily).map(([name, stack]) => (
        <div key={name}>
          <div style={{ fontFamily: `var(--font-${name})`, fontSize: 28, lineHeight: "36px" }}>
            Il1 O0 B8 · 0123456789 · λ Σ ∀ ∈ → −
          </div>
          <div className="code sm-muted">
            --font-{name}: {stack}
          </div>
        </div>
      ))}
    </div>
  ),
};
