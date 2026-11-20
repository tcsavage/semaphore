import type { Meta, StoryObj } from "@storybook/react-vite";
import vocabulary from "../../guidelines/components/Diagram.preview.svg?raw";
import { componentGuide, section } from "../guidelines";

const meta: Meta = {
  title: "Foundations/Diagrams",
  parameters: {
    docs: {
      description: {
        component: `${section("Diagrams")}\n\n${componentGuide("Diagram")}`,
      },
    },
  },
};
export default meta;
type Story = StoryObj;

/** The vocabulary diagram from the design system: CSS classes only, no React. */
export const Vocabulary: Story = {
  render: () => (
    <div
      style={{ background: "var(--surface-raised)", border: "1px solid var(--line)", borderRadius: "var(--radius-md)" }}
      // The SVG is the design system's own preview markup, copied verbatim.
      dangerouslySetInnerHTML={{ __html: vocabulary.replace("<svg ", '<svg style="display:block;width:100%;height:auto" ') }}
    />
  ),
};
