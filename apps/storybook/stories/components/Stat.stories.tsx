import { Stat } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { hueArg, levelArg, patternArg, symbolArg } from "../args";

const meta: Meta<typeof Stat> = {
  title: "Components/Data marks/Stat",
  component: Stat,
  args: { label: "P95 latency", value: "412", unit: "ms", delta: 128, deltaUnit: " ms", deltaLabel: "vs last hour" },
  argTypes: { status: levelArg, hue: hueArg, pattern: patternArg, symbol: symbolArg },
  parameters: {
    docs: {
      description: {
        component:
          "A KPI tile. The delta is neutral ink with an arrow — direction is not judgement. Whether a change is good is said by `status`.",
      },
    },
  },
  decorators: [(Story, ctx) => (ctx.parameters.wide ? <Story /> : <div style={{ maxWidth: 280 }}><Story /></div>)],
};
export default meta;
type Story = StoryObj<typeof Stat>;

export const Default: Story = {};

export const WithStatus: Story = { args: { status: "warn" } };

export const Category: Story = { args: { label: "api requests / min", value: "18,420", unit: undefined, delta: 6.2, deltaUnit: " %", hue: "blue" } };

export const Row: Story = {
  render: () => (
    <div className="sb-grid" style={{ maxWidth: "none" }}>
      <Stat label="Requests / min" value="18,420" delta={6.2} deltaUnit=" %" deltaLabel="vs last hour" />
      <Stat label="P95 latency" value="412" unit="ms" delta={128} deltaUnit=" ms" status="warn" />
      <Stat label="Queue depth" value="1,284" delta={1164} deltaLabel="since 09:12" status="danger" />
      <Stat label="Error rate" value="0.04" unit="%" delta={0} status="ok" />
    </div>
  ),
  parameters: { wide: true },
};
