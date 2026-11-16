import { Card, Menu, Meter, Sparkline, Status, Tag } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

const meta: Meta<typeof Card> = {
  title: "Components/Containers/Card",
  component: Card,
  args: { title: "Home lab cluster", subtitle: "3 nodes · eu-west-2", children: "Cards are neutral: a category shows through a Tag or Mark inside, never a tinted card." },
  parameters: {
    docs: {
      description: {
        component:
          "A bordered tile for one thing's information. Chrome is neutral. Pass `onClick` or `href` to make the whole card interactive — then it holds no other controls.",
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {};

export const Composed: Story = {
  args: {
    subtitle: undefined,
    meta: <Status level="info">Paused</Status>,
    actions: (
      <Menu
        trigger="icon"
        label="Project actions"
        align="end"
        items={[{ label: "Open" }, { label: "Snooze a week" }, { separator: true }, { label: "Archive", danger: true }]}
      />
    ),
    footer: (
      <>
        <span>Due in 6 weeks</span>
        <Sparkline label="Activity" data={[5, 4, 3, 1, 1, 2, 1, 0, 0, 1, 0, 0, 0, 0]} hue="green" width={96} height={20} />
      </>
    ),
    children: (
      <div style={{ display: "grid", gap: 12 }}>
        <div>
          <Tag hue="green" symbol="star">
            Side project
          </Tag>
        </div>
        <Meter label="Progress" value={72} hue="green" />
        <div className="sm-muted">Next: upgrade the nodes once the compiler milestone lands.</div>
      </div>
    ),
  },
};

export const Interactive: Story = { args: { onClick: fn() } };

export const Selected: Story = { args: { onClick: fn(), selected: true } };

export const Dense: Story = { args: { dense: true } };

export const Narrow: Story = {
  name: "Narrow: meta wraps under the title",
  args: { meta: <Status level="danger">Down</Status> },
  decorators: [(Story) => <div style={{ maxWidth: 280 }}><Story /></div>],
};
