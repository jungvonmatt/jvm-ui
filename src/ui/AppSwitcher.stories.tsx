import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileText, Folder, Users } from "lucide-react";
import { AppSwitcher } from "./AppSwitcher";

const meta = {
  title: "Menus/AppSwitcher",
  component: AppSwitcher,
  tags: ["autodocs"],
  args: {
    "aria-label": "Switch apps",
    items: [
      { href: "https://offers.example.com", label: "Offers", icon: <FileText /> },
      { href: "https://assets.example.com", label: "Assets", icon: <Folder /> },
      { href: "https://people.example.com", label: "People", icon: <Users /> },
      { href: "https://projects.example.com", label: "Projects" },
    ],
  },
} satisfies Meta<typeof AppSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const ManyApps: Story = {
  args: {
    items: Array.from({ length: 24 }, (_, index) => ({
      href: `https://app-${index + 1}.example.com`,
      label: `Application ${index + 1}`,
    })),
  },
};
