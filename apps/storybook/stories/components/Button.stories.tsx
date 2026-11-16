import { Button } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { symbolArg } from "../args";

const meta: Meta<typeof Button> = {
  title: "Components/Commands/Button",
  component: Button,
  args: { children: "Export CSV", onClick: fn() },
  argTypes: { variant: { control: "inline-radio", options: ["quiet", "primary", "danger"] }, icon: symbolArg },
  parameters: {
    docs: {
      description: {
        component:
          "A command, neutral by default. At most one `primary` per view. `danger` is for destructive actions: red-ink text, red border and the octagon — never hazard stripes.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Quiet: Story = {};

export const Primary: Story = { args: { variant: "primary", children: "Refresh" } };

export const Danger: Story = { args: { variant: "danger", children: "Drain node" } };

export const Disabled: Story = { args: { disabled: true } };

export const WithIcon: Story = { args: { icon: "star", children: "Favourite" } };

export const All: Story = {
  render: () => (
    <div className="sb-row">
      <Button variant="primary">Refresh</Button>
      <Button>Export CSV</Button>
      <Button variant="danger">Drain node</Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
};
