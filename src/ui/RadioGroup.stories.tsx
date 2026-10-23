import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "./RadioGroup";

const meta = {
  title: "Primitives/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  args: {
    "aria-label": "Visibility",
    defaultValue: "private",
  },
  render: (args) => (
    <RadioGroup {...args}>
      <label className="flex items-center gap-2 text-small">
        <RadioGroupItem value="private" />
        Private
      </label>
      <label className="flex items-center gap-2 text-small">
        <RadioGroupItem value="public" />
        Public
      </label>
      <label className="flex items-center gap-2 text-small">
        <RadioGroupItem value="restricted" disabled />
        Restricted (unavailable)
      </label>
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Unselected: Story = { args: { defaultValue: undefined } };
export const Disabled: Story = { args: { disabled: true } };
export const Horizontal: Story = {
  args: { orientation: "horizontal", className: "flex gap-4" },
};
export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState("private");
    return (
      <RadioGroup {...args} value={value} onValueChange={setValue}>
        <label className="flex items-center gap-2 text-small">
          <RadioGroupItem value="private" />
          Private
        </label>
        <label className="flex items-center gap-2 text-small">
          <RadioGroupItem value="public" />
          Public
        </label>
      </RadioGroup>
    );
  },
};
