import { DiffHunk } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { hueArg } from "../args";

const meta: Meta<typeof DiffHunk> = {
  title: "Components/Changes/DiffHunk",
  component: DiffHunk,
  args: {
    header: "@@ -41,4 +41,5 @@ runQuery",
    hue: "purple",
    lines: [
      { old: 41, new: 41, text: "export async function runQuery(q: Query) {" },
      { change: "remove", old: 42, text: "  const shards = await cluster.shards();" },
      { change: "add", new: 42, text: "  const shards = await cluster.shards({ healthyOnly: true });" },
      { change: "add", new: 43, text: "  if (shards.length === 0) throw new ClusterUnavailable(q.index);" },
      { old: 43, new: 44, text: "  return fanOut(shards, q);" },
      { old: 44, new: 45, text: "}" },
    ],
  },
  argTypes: { hue: hueArg },
  parameters: {
    docs: {
      description: {
        component:
          "Added lines sit on the file's `-soft` tint, removed lines on `surface-sunken` in `ink-muted`. Change is never red/green.",
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 720 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof DiffHunk>;

export const Default: Story = {};

export const NoCategory: Story = { name: "No category hue", args: { hue: undefined } };
