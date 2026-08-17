import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field } from "./Field";
import { Input } from "./Input";

const meta = {
  title: "Primitives/Field",
  component: Field,
  tags: ["autodocs"],
  args: {
    label: "Full name",
    htmlFor: "name",
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: <Input id="name" placeholder="Ada Lovelace" /> },
};

export const WithHint: Story = {
  args: {
    hint: "As it should appear on the diagram.",
    children: <Input id="name" placeholder="Ada Lovelace" />,
  },
};

export const WithError: Story = {
  args: {
    error: "This field is required.",
    children: <Input id="name" placeholder="Ada Lovelace" />,
  },
};
