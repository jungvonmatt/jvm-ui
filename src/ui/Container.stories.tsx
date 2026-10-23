import type { Meta, StoryObj } from "@storybook/react-vite";
import { Container } from "./Container";

const meta = {
  title: "Primitives/Container",
  component: Container,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  argTypes: {
    as: {
      control: "select",
      options: ["div", "main", "section", "article"],
    },
    fullWidth: { control: "boolean" },
  },
  args: {
    as: "div",
    fullWidth: false,
    className: "bg-surface-soft",
    children: <h2 className="text-title">Project overview</h2>,
  },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const FullWidth: Story = { args: { fullWidth: true } };
export const Section: Story = {
  args: { as: "section", "aria-label": "Projects" },
};
