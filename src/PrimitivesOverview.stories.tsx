import type { Meta, StoryObj } from "@storybook/react-vite";
import { PrimitivesOverview } from "./PrimitivesOverview";

const meta = {
  title: "Primitives/Overview",
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  render: () => <PrimitivesOverview />,
};
