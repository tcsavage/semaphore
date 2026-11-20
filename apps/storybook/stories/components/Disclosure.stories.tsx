import { Disclosure } from "@tcsavage/semaphore-react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { componentGuide } from "../guidelines";

const meta: Meta<typeof Disclosure> = {
  title: "Components/Containers/Disclosure",
  component: Disclosure,
  args: {
    summary: "Show query",
    children: <code className="code">status=503 path=/v2/search window=15m</code>,
    onToggle: fn(),
  },
  argTypes: { variant: { control: "inline-radio", options: ["inline", "section"] } },
  parameters: {
    docs: {
      description: {
        component: componentGuide("Disclosure"),
      },
    },
  },
  decorators: [(Story) => <div className="sb-narrow"><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Disclosure>;

export const Default: Story = {};

export const Open: Story = { args: { defaultOpen: true } };

export const Sections: Story = {
  name: "Stacked sections",
  render: () => (
    <div>
      <Disclosure variant="section" summary="In progress" meta="3" defaultOpen>
        Upgrade nodes · Rotate certificates · Re-index search
      </Disclosure>
      <Disclosure variant="section" summary="Done this month" meta="11">
        Eleven completed items.
      </Disclosure>
      <Disclosure variant="section" summary="Snoozed" meta="2">
        Two snoozed items.
      </Disclosure>
    </div>
  ),
};
