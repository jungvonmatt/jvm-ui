import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Toggle } from "./Toggle";

const meta = {
  title: "Primitives/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  args: {
    "aria-label": "Toggle setting",
    checked: false,
    onCheckedChange: () => {},
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: (args) => {
    const [on, setOn] = useState(false);
    return <Toggle {...args} checked={on} onCheckedChange={setOn} />;
  },
};

export const On: Story = {
  render: (args) => <Toggle {...args} checked onCheckedChange={() => {}} />,
};

export const Disabled: Story = {
  render: (args) => (
    <Toggle {...args} checked disabled onCheckedChange={() => {}} />
  ),
};
