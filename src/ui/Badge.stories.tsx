import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";

const meta = {
  title: "Primitives/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    tone: {
      control: "inline-radio",
      options: ["soft", "ink", "accent", "canvas"],
    },
  },
  args: {
    tone: "soft",
    children: "Badge",
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Soft: Story = { args: { tone: "soft" } };
export const Ink: Story = { args: { tone: "ink" } };
export const Accent: Story = { args: { tone: "accent" } };
export const Canvas: Story = { args: { tone: "canvas" } };

export const AllTones: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
      <Badge tone="soft">Soft</Badge>
      <Badge tone="ink">Ink</Badge>
      <Badge tone="accent">Accent</Badge>
      <Badge tone="canvas">Canvas</Badge>
    </div>
  ),
};
