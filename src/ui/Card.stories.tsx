import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card";

const meta = {
  title: "Primitives/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    surface: {
      control: "inline-radio",
      options: ["soft", "canvas", "hairline"],
    },
  },
  args: {
    surface: "soft",
    children: "Card content",
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Soft: Story = { args: { surface: "soft" } };
export const Canvas: Story = { args: { surface: "canvas" } };
export const Hairline: Story = { args: { surface: "hairline" } };

export const AllSurfaces: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem", maxWidth: 320 }}>
      <Card surface="soft">Soft surface</Card>
      <Card surface="canvas">Canvas surface</Card>
      <Card surface="hairline">Hairline surface</Card>
    </div>
  ),
};
