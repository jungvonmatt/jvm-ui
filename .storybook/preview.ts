import type { Preview } from "@storybook/react-vite";
import "./fonts.css";
import "../src/styles/theme.css";

const preview: Preview = {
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
