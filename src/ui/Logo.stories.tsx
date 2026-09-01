import type { Meta, StoryObj } from "@storybook/react-vite";
import { Logo } from "./Logo";

const meta = {
  title: "Brand/Logo",
  component: Logo,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["wordmark", "horse"],
    },
  },
  args: {
    variant: "wordmark",
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wordmark: Story = {
  args: { style: { width: "20rem" } },
};

export const Horse: Story = {
  args: { variant: "horse" },
};
