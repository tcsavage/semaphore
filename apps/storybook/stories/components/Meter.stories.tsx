import { Meter } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { hueArg, patternArg } from "../args";

const meta: Meta<typeof Meter> = {
  title: "Components/Data marks/Meter",
  component: Meter,
  args: { label: "Progress", value: 72, max: 100 },
  argTypes: { hue: hueArg, pattern: patternArg, size: { control: "inline-radio", options: ["md", "sm"] } },
  parameters: {
    docs: {
      description: {
        component:
          "A value against a known maximum. The fill's hue is the category of the thing measured, never its health: a nearly-full meter does not turn red.",
      },
    },
  },
  decorators: [(Story) => <div className="sb-narrow"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Meter>;

export const Neutral: Story = {};

export const Category: Story = { args: { hue: "teal" } };

export const WithTarget: Story = { args: { label: "Disk", value: 412, max: 500, target: 400, hue: "blue", display: "412 / 500 GB" } };

export const Small: Story = { args: { size: "sm", hue: "purple", hideValue: true } };

export const Aligned: Story = {
  name: "Stacked and aligned",
  render: () => (
    <div className="sb-stack" style={{ gap: "var(--space-3)", ["--sm-meter-label" as string]: "64px", ["--sm-meter-value" as string]: "20ch" }}>
      <Meter label="db" value={412} max={500} hue="teal" target={400} display="412 / 500 GB" />
      <Meter label="cache" value={9.6} max={16} hue="green" display="9.6 / 16 GB" />
      <Meter label="batch" value={37} max={64} hue="red" display="37 / 64 cores" />
      <Meter label="export" value={1800} max={10000} hue="yellow" pattern="dots" display="1,800 / 10,000 files" />
    </div>
  ),
};
