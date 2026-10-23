import type { Meta, StoryObj } from "@storybook/react-vite";
import { ColorsContent, FoundationPage } from "./Foundations";
import "./styles/overview.css";

const meta = {
  title: "Foundations/Colors",
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Colors: Story = {
  render: () => (
    <FoundationPage title="Colors">
      <ColorsContent />
    </FoundationPage>
  ),
};
