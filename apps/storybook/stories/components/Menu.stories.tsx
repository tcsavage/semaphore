import { Menu, type MenuItem } from "@tcsavage/semaphore-react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { componentGuide } from "../guidelines";

const meta: Meta<typeof Menu> = {
  title: "Components/Commands/Menu",
  component: Menu,
  args: {
    label: "Actions",
    items: [
      { label: "Open", shortcut: "↵", onSelect: fn() },
      { label: "Duplicate", shortcut: "⌘D", onSelect: fn() },
      { label: "Move to…", disabled: true },
      { separator: true },
      { label: "Delete", danger: true, onSelect: fn() },
    ],
  },
  argTypes: {
    trigger: { control: "inline-radio", options: ["button", "icon"] },
    align: { control: "inline-radio", options: ["start", "end"] },
  },
  parameters: {
    docs: {
      description: {
        component: componentGuide("Menu"),
      },
      story: { height: "260px" },
    },
  },
  decorators: [(Story) => <div style={{ minHeight: 240 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Menu>;

export const Default: Story = {};

export const Open: Story = { args: { defaultOpen: true } };

export const IconTrigger: Story = { args: { trigger: "icon", label: "Project actions", defaultOpen: true } };

export const Categories: Story = {
  name: "Category items",
  args: {
    label: "Filter by service",
    defaultOpen: true,
    items: [
      { heading: "Services" },
      { label: "api", hue: "blue", keepOpen: true },
      { label: "worker", hue: "yellow", keepOpen: true },
      { label: "search", hue: "purple", symbol: "diamond", keepOpen: true },
      { label: "functions", hue: "teal", glyph: "λ", keepOpen: true },
    ],
  },
};

export const Checkable: Story = {
  name: "Checkbox items (sort)",
  render: () => {
    const [sort, setSort] = useState("Value");
    const items: MenuItem[] = [
      { heading: "Sort by" },
      ...["Value", "Name", "Canonical order"].map((label) => ({ label, checked: sort === label, onSelect: () => setSort(label) })),
    ];
    return <Menu label={`Sort: ${sort}`} items={items} />;
  },
};
