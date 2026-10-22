import type { Meta, StoryObj } from "@storybook/react-vite";
import { Navigation } from "./Navigation";

const meta = {
  title: "Layout/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  args: {
    "aria-label": "Main navigation",
    pathname: "/dashboard",
    items: [
      { href: "/dashboard", label: "Dashboard" },
      { href: "/ui", label: "UI" },
    ],
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NestedRoute: Story = {
  args: {
    pathname: "/dashboard/settings",
  },
};

export const NoActiveRoute: Story = {
  args: {
    pathname: "/profile",
  },
};

export const CustomLinks: Story = {
  args: {
    renderLink: (props) => <a {...props} data-custom-link />,
  },
};
