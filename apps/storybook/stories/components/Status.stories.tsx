import { Status, WEIGHTS, type StatusLevel } from "@semaphore/react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { levelArg, weightArg } from "../args";

const LEVELS: StatusLevel[] = ["ok", "info", "unknown", "warn", "danger"];

const meta: Meta<typeof Status> = {
  title: "Components/Labels and signals/Status",
  component: Status,
  args: { level: "warn", weight: "outline" },
  argTypes: { level: levelArg, weight: weightArg },
  parameters: {
    docs: {
      description: {
        component:
          "The only home of status semantics: a symbol and a word, so it reads without colour. `warn` and `danger` carry the striped tab and never go below `outline`.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Status>;

export const Default: Story = {};

export const SpecificWord: Story = { args: { level: "danger", children: "Down" } };

export const AllLevels: Story = {
  name: "Levels × weights",
  render: () => (
    <div className="sb-stack" style={{ gap: "var(--space-3)" }}>
      {WEIGHTS.map((w) => (
        <div key={w} className="sb-row">
          <span className="label sm-muted" style={{ width: 80 }}>
            {w}
          </span>
          {LEVELS.map((l) => (
            <Status key={l} level={l} weight={w} />
          ))}
        </div>
      ))}
    </div>
  ),
};
