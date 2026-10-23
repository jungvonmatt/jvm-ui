import type { Meta, StoryObj } from "@storybook/react-vite";
import { FoundationPage, TypographyContent } from "./Foundations";
import "./styles/overview.css";

const meta = {
  title: "Foundations/Typography",
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Typography: Story = {
  render: () => (
    <FoundationPage title="Typography">
      <TypographyContent />
    </FoundationPage>
  ),
};
