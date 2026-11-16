import { Underline, UNDERLINES } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { hueArg } from "../args";

const meta: Meta<typeof Underline> = {
  title: "Components/Labels and signals/Underline",
  component: Underline,
  args: { children: "Renzo", index: 2 },
  argTypes: { hue: hueArg, style: { control: "inline-radio", options: [...UNDERLINES] }, hues: { control: "inline-radio", options: [8, 6] } },
  parameters: {
    docs: {
      description: {
        component:
          "A name carrying a colour identity through a thick underline, so mentions can be matched while scanning. The text stays ink. Never on links.",
      },
    },
  },
  decorators: [(Story) => <span className="body"><Story /></span>],
};
export default meta;
type Story = StoryObj<typeof Underline>;

export const Default: Story = {};

export const Explicit: Story = { args: { index: undefined, hue: "teal", style: "dashed" } };

export const InProse: Story = {
  name: "In running text",
  render: () => (
    <p className="body sb-narrow" style={{ margin: 0 }}>
      <Underline index={0}>Renzo</Underline> paged <Underline index={1}>Amara</Underline> at 09:14;{" "}
      <Underline index={2}>Kenji</Underline> took the search incident and handed the worker backlog to{" "}
      <Underline index={9}>Lotte</Underline>. <Underline index={0}>Renzo</Underline> is reviewing the fix.
    </p>
  ),
};
