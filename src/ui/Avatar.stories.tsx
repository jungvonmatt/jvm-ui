import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar";

const meta = {
  title: "Primitives/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: {
    name: "Ada Lovelace",
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {};

export const Small: Story = {
  args: { size: "small" },
};

export const WithImage: Story = {
  args: {
    name: "Grace Hopper",
    src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%230a342d'/%3E%3Ccircle cx='20' cy='15' r='8' fill='%23f8f8f8'/%3E%3Cpath d='M5 40c1-10 7-15 15-15s14 5 15 15' fill='%23f8f8f8'/%3E%3C/svg%3E",
  },
};
