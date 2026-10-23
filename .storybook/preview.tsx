import type { Preview } from "@storybook/react-vite";
import brandedStyles from "../src/styles/theme.css?inline";
import whitelabelStyles from "../src/styles/whitelabel.css?inline";

const preview: Preview = {
  decorators: [
    (Story, context) => (
      <>
        <style>{context.parameters.theme === "whitelabel"
          ? whitelabelStyles
          : brandedStyles}</style>
        <style>{"body, #storybook-root { font-family: var(--font-body); }"}</style>
        <Story />
      </>
    ),
  ],
  parameters: {
    options: {
      storySort: {
        method: "alphabetical",
        order: [
          "Design System",
          ["Overview"],
          "Foundations",
          ["Colors", "Typography"],
          "Primitives",
          ["Overview", "*"],
          "Form Example",
          "*",
          "White-Label",
          ["Overview"],
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
