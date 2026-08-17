import type { Meta, StoryObj } from "@storybook/react-vite";
import { Settings } from "lucide-react";
import { IconButton } from "./IconButton";

const meta = {
  title: "Primitives/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost", "danger"],
    },
  },
  args: {
    "aria-label": "Settings",
    variant: "ghost",
    children: <Settings className="h-4 w-4" aria-hidden />,
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ghost: Story = { args: { variant: "ghost" } };
export const Primary: Story = { args: { variant: "primary" } };
export const Secondary: Story = { args: { variant: "secondary" } };
export const Danger: Story = { args: { variant: "danger" } };

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem" }}>
      <IconButton aria-label="Primary" variant="primary">
        <Settings className="h-4 w-4" aria-hidden />
      </IconButton>
      <IconButton aria-label="Secondary" variant="secondary">
        <Settings className="h-4 w-4" aria-hidden />
      </IconButton>
      <IconButton aria-label="Ghost" variant="ghost">
        <Settings className="h-4 w-4" aria-hidden />
      </IconButton>
      <IconButton aria-label="Danger" variant="danger">
        <Settings className="h-4 w-4" aria-hidden />
      </IconButton>
    </div>
  ),
};
