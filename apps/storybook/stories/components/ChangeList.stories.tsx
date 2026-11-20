import { ChangeList } from "@tcsavage/semaphore-react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { componentGuide } from "../guidelines";

const meta: Meta<typeof ChangeList> = {
  title: "Components/Changes/ChangeList",
  component: ChangeList,
  args: {
    items: [
      { change: "change", path: "compiler/parser/expr.fox", hue: "blue", kind: "λ", kindLabel: "functions", added: 42, removed: 7 },
      { change: "add", path: "compiler/types/infer_rows.fox", hue: "yellow", kind: "Σ", kindLabel: "types", added: 188 },
      { change: "change", path: "compiler/types/unify.fox", hue: "yellow", kind: "λ", kindLabel: "functions", added: 15, removed: 31 },
      { change: "remove", path: "compiler/codegen/legacy_ir.fox", hue: "purple", removed: 260 },
      { change: "rename", path: "docs/kinds.md → docs/calling-conventions.md", added: 3, removed: 3 },
    ],
  },
  parameters: {
    docs: {
      description: {
        component: componentGuide("ChangeList"),
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 640 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof ChangeList>;

export const Default: Story = {};
