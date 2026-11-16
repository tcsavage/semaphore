import { Button, HazardBanner } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta<typeof HazardBanner> = {
  title: "Components/Labels and signals/HazardBanner",
  component: HazardBanner,
  args: {
    level: "danger",
    title: "Search cluster is down — 3 of 3 nodes unreachable since 09:12 UTC",
    children: "Queries fall back to the cache. Indexing is paused; 1,284 documents are waiting.",
  },
  argTypes: { level: { control: "inline-radio", options: ["danger", "warn"] } },
  parameters: {
    docs: {
      description: {
        component:
          "A page-level notice for a live hazard: hazard tape over a tinted body. At most one danger and one warn per page; remove it when the condition clears.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof HazardBanner>;

export const Danger: Story = {};

export const Warn: Story = {
  args: { level: "warn", title: "Worker queue is backing up", children: "P95 latency is 412 ms against a 250 ms target since 10:40 UTC." },
};

export const WithAction: Story = { args: { action: <Button variant="primary">Open runbook</Button> } };
