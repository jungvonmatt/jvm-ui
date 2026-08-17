import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Checkbox } from "./Checkbox";

const meta = {
  title: "Primitives/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: {
    ariaLabel: "Accept",
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = { args: { defaultChecked: false } };
export const Checked: Story = { args: { defaultChecked: true } };
export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true },
};

export const WithLabel: Story = {
  render: () => {
    const [checked, setChecked] = useState(true);
    return (
      <label
        style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
      >
        <Checkbox
          checked={checked}
          onCheckedChange={setChecked}
          ariaLabel="Subscribe"
        />
        <span style={{ fontSize: "0.9375rem" }}>Subscribe to updates</span>
      </label>
    );
  },
};
