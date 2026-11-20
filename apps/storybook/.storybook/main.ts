import type { StorybookConfig } from "@storybook/react-vite";
import { fileURLToPath } from "node:url";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  core: { disableTelemetry: true },
  viteFinal: (config) =>
    mergeConfig(config, {
      resolve: {
        // Read the component sources directly so edits hot-reload without rebuilding the package.
        alias: [
          {
            find: /^@tcsavage\/semaphore-react$/,
            replacement: fileURLToPath(new URL("../../../packages/react/src/index.ts", import.meta.url)),
          },
        ],
      },
    }),
};

export default config;
