import "@tcsavage/semaphore-tokens/fonts.css";
import "@tcsavage/semaphore-tokens/tokens.css";
import "@tcsavage/semaphore-tokens/typography.css";
import "@tcsavage/semaphore-react/styles.css";
import "./preview.css";

import type { Decorator, Preview } from "@storybook/react-vite";

type ThemeGlobal = "light" | "dark" | "both";

/** Renders each story on a themed frame; "both" shows light and dark side by side. */
const withTheme: Decorator = (Story, context) => {
  const theme = (context.globals.theme ?? "light") as ThemeGlobal;
  document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";
  if (theme === "both")
    return (
      <div className="sb-both">
        <div className="sb-frame" data-theme="light">
          <Story />
        </div>
        <div className="sb-frame" data-theme="dark">
          <Story />
        </div>
      </div>
    );
  return (
    <div className="sb-frame" data-theme={theme}>
      <Story />
    </div>
  );
};

const preview: Preview = {
  decorators: [withTheme],
  tags: ["autodocs"],
  globalTypes: {
    theme: {
      description: "Semaphore theme",
      toolbar: {
        title: "Theme",
        icon: "contrast",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
          { value: "both", title: "Side by side" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  parameters: {
    layout: "fullscreen",
    controls: { expanded: true, sort: "requiredFirst" },
    options: {
      storySort: {
        order: [
          "Introduction",
          "Foundations",
          ["Colour", "Typography", "Space and shape", "Encoding grammar", "Glyphs", "Hazard and status", "Iconography", "Diagrams"],
          "Components",
          ["Data marks", "Containers", "Labels and signals", "Commands", "Changes"],
        ],
      },
    },
  },
};

export default preview;
