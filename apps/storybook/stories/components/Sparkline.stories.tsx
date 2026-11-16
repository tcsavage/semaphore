import { Sparkline } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { hueArg } from "../args";

const SERIES = [120, 140, 135, 180, 260, 410, 620, 880, 1040, 1180, 1250, 1284];

const meta: Meta<typeof Sparkline> = {
  title: "Components/Data marks/Sparkline",
  component: Sparkline,
  args: { data: SERIES, label: "Queue depth", showValue: true },
  argTypes: { hue: hueArg },
  parameters: {
    docs: {
      description: {
        component:
          "The shape of a short series, with its last point marked. Show the current value beside it; never colour a sparkline by whether it is going up or down.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Sparkline>;

export const Default: Story = {};

export const Category: Story = { args: { hue: "yellow" } };

export const Area: Story = { args: { hue: "blue", area: true, width: 200, height: 40 } };

export const Baseline: Story = { args: { hue: "purple", baseline: 600 } };

export const SharedScale: Story = {
  name: "Compared: shared min and max",
  render: () => (
    <div className="sb-stack" style={{ gap: "var(--space-2)" }}>
      {[
        { hue: "blue" as const, data: [92, 88, 85, 90, 87, 84, 86, 83, 84, 82, 85, 84] },
        { hue: "yellow" as const, data: [180, 190, 210, 240, 260, 300, 320, 350, 380, 400, 405, 412] },
        { hue: "teal" as const, data: [14, 13, 12, 15, 14, 12, 11, 12, 13, 12, 12, 12] },
      ].map((s) => (
        <Sparkline key={s.hue} data={s.data} hue={s.hue} min={0} max={420} showValue display={`${s.data.at(-1)} ms`} />
      ))}
    </div>
  ),
};
