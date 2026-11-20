import { Legend } from "@tcsavage/semaphore-react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SERVICES } from "../args";
import { componentGuide } from "../guidelines";

const meta: Meta<typeof Legend> = {
  title: "Components/Labels and signals/Legend",
  component: Legend,
  args: { items: SERVICES.slice(0, 6).map((label) => ({ label })) },
  argTypes: { hues: { control: "inline-radio", options: [8, 6] } },
  parameters: {
    docs: {
      description: {
        component: componentGuide("Legend"),
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Legend>;

export const Default: Story = {};

export const Vertical: Story = {
  args: {
    vertical: true,
    items: SERVICES.slice(0, 4).map((label, i) => ({ label, value: [4210, 3880, 1120, 2760][i]!.toLocaleString("en-GB") })),
  },
  decorators: [(Story) => <div style={{ maxWidth: 240 }}><Story /></div>],
};

export const Patterned: Story = { name: "Past eight: patterns", args: { items: SERVICES.map((label) => ({ label })) } };

export const Glyphs: Story = {
  name: "Neutral glyph legend",
  args: {
    neutral: true,
    items: [
      { label: "added", glyph: "+" },
      { label: "removed", glyph: "−" },
      { label: "changed", glyph: "~" },
      { label: "renamed", glyph: "→" },
      { label: "function", glyph: "λ" },
    ],
  },
};

export const Symbols: Story = {
  name: "Neutral symbol legend",
  args: {
    neutral: true,
    items: [
      { label: "primary", symbol: "circle" },
      { label: "replica", symbol: "ring" },
      { label: "arbiter", symbol: "diamond" },
    ],
  },
};
