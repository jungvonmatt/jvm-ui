import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Select, SelectItem } from "./Select";

const meta = {
  title: "Primitives/Select",
  component: Select,
  tags: ["autodocs"],
  args: {
    placeholder: "Pick a role…",
    "aria-label": "Role",
    children: <SelectItem value="captain">Captain</SelectItem>,
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 260 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Select {...args}>
      <SelectItem value="captain">Captain</SelectItem>
      <SelectItem value="navigator">Navigator</SelectItem>
      <SelectItem value="engineer">Engineer</SelectItem>
    </Select>
  ),
};

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState("navigator");
    return (
      <Select {...args} value={value} onValueChange={setValue}>
        <SelectItem value="captain">Captain</SelectItem>
        <SelectItem value="navigator">Navigator</SelectItem>
        <SelectItem value="engineer">Engineer</SelectItem>
      </Select>
    );
  },
};

export const Disabled: Story = {
  render: (args) => (
    <Select {...args} disabled>
      <SelectItem value="captain">Captain</SelectItem>
    </Select>
  ),
};
