import { encode, List, Mark, Status, type ListItem, type StatusLevel } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";

const HEALTH: [string, StatusLevel, string, string][] = [
  ["api", "ok", "Healthy", "eu-west-1 · p95 84 ms"],
  ["search", "danger", "Down", "eu-west-1"],
  ["worker", "warn", "Degraded", "eu-west-2 · p95 412 ms"],
  ["metrics", "unknown", "No data", "us-east-1"],
];

const items: ListItem[] = HEALTH.map(([name, level, word, desc], i) => ({
  key: name,
  leading: <Mark {...encode(i)} size={12} />,
  title: name,
  description: desc,
  trailing: <Status level={level}>{word}</Status>,
}));

const meta: Meta<typeof List> = {
  title: "Components/Containers/List",
  component: List,
  args: { items, label: "Services" },
  parameters: {
    docs: {
      description: {
        component:
          "Rows with a leading slot, title and description, and a trailing slot. `onSelect` makes rows buttons; selected rows get the neutral selection ground and a check.",
      },
    },
  },
  decorators: [(Story) => <div className="sb-narrow"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof List>;

export const Default: Story = {};

export const Dense: Story = { args: { dense: true } };

export const Agenda: Story = {
  args: {
    dividers: false,
    items: [
      { leading: "09:00", title: "Stand-up", trailing: "15 min" },
      { leading: "10:30", title: "Search incident review", description: "Room 4 · Kenji, Amara", trailing: "45 min" },
      { leading: "14:00", title: "Capacity planning", trailing: "1 h" },
    ],
  },
};

export const Selectable: Story = {
  args: { onSelect: fn() },
  render: (args) => {
    const [selected, setSelected] = useState(0);
    return (
      <List
        {...args}
        items={args.items.map((it, i) => ({ ...it, selected: i === selected, disabled: i === 3 }))}
        onSelect={(it, i) => {
          setSelected(i);
          args.onSelect?.(it, i);
        }}
      />
    );
  },
};
