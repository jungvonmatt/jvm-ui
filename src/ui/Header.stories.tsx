import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileText, Folder, LogOut, Users, User } from "lucide-react";
import { DropdownMenuItem, DropdownMenuSeparator } from "./DropdownMenu";
import { Header } from "./Header";
import { Navigation } from "./Navigation";
import { UserMenu } from "./UserMenu";

const meta = {
  title: "Layout/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    productName: "AppName",
    homeHref: "/dashboard",
    navigation: (
      <Navigation
        aria-label="Main navigation"
        pathname="/dashboard"
        items={[
          { href: "/one", label: "One" },
          { href: "/two", label: "Two" },
          { href: "/three", label: "Three" },
          { href: "/four", label: "Four" },
        ]}
      />
    ),
    userMenu: (
      <UserMenu
        displayName="Jean-Remy von Matt"
        email="jean-remy@jvm.com"
        aria-label="Account menu"
      >
        <DropdownMenuItem asChild className="min-h-11">
          <a href="#profile">
            <User aria-hidden className="size-4" />
            Profile
          </a>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="min-h-11">
          <LogOut aria-hidden className="size-4" />
          Sign out
        </DropdownMenuItem>
      </UserMenu>
    ),
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutNavigation: Story = {
  args: { navigation: null },
};

export const WithoutUserMenu: Story = {
  args: { userMenu: null },
};

export const WithAppSwitcher: Story = {
  args: {
    appSwitcher: {
      "aria-label": "Switch apps",
      items: [
        { href: "https://offers.example.com", label: "Offers", icon: <FileText /> },
        { href: "https://assets.example.com", label: "Assets", icon: <Folder /> },
        { href: "https://people.example.com", label: "People", icon: <Users /> },
        { href: "https://projects.example.com", label: "Projects" },
      ],
    },
  },
};

export const AppSwitcherWithoutUserMenu: Story = {
  args: { ...WithAppSwitcher.args, userMenu: null },
};

export const LongProductName: Story = {
  args: { productName: "Offers and project management" },
};

export const CustomBrandLink: Story = {
  args: {
    renderBrandLink: (props) => <a {...props} data-custom-brand-link />,
  },
};

export const CustomBrand: Story = {
  args: {
    productName: "Workspace",
    brand: <span aria-hidden className="text-title">Acme</span>,
  },
};

export const ProductOnly: Story = {
  args: { productName: "Workspace", brand: null },
};
