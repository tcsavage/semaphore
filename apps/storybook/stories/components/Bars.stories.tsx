import { Bars, encode } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SERVICES } from "../args";

const VALUES = [4210, 3880, 1120, 2760, 2400, 1990, 3720, 1400, 1080, 820, 560, 310];
const data = SERVICES.map((label, i) => ({ label, value: VALUES[i]!, display: VALUES[i]!.toLocaleString("en-GB") }));

const meta: Meta<typeof Bars> = {
  title: "Components/Data marks/Bars",
  component: Bars,
  args: { data: data.slice(0, 6) },
  argTypes: { hues: { control: "inline-radio", options: [8, 6] } },
  parameters: {
    docs: {
      description: {
        component:
          "A horizontal bar list for categorical comparisons, encoded hue first, then pattern. Bars have square ends and start at zero; values are right-aligned mono.",
      },
    },
  },
  decorators: [(Story) => <div className="sb-narrow"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Bars>;

export const Default: Story = {};

export const TwelveCategories: Story = {
  name: "12 categories: hue, then pattern",
  args: { data },
};

export const SortedKeepsColour: Story = {
  name: "Sorted by value, colours from canonical order",
  args: {
    data: data.map((d, i) => ({ ...d, ...encode(i) })).sort((a, b) => b.value - a.value),
  },
};

export const SixHues: Story = {
  name: "Six hues (no orange or red)",
  args: { data, hues: 6 },
};
