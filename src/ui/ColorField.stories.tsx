import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ColorField } from "./ColorField";

const meta = {
  title: "Primitives/ColorField",
  component: ColorField,
  tags: ["autodocs"],
  args: {
    id: "color",
    label: "Accent colour",
    value: "#00eb73",
    onChange: () => {},
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 260 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ColorField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState("#00eb73");
    return <ColorField {...args} value={value} onChange={setValue} />;
  },
};

export const Disabled: Story = {
  render: (args) => (
    <ColorField {...args} value="#0a342d" onChange={() => {}} disabled />
  ),
};
