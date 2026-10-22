import type { Meta, StoryObj } from "@storybook/react-vite";
import { LogOut, User } from "lucide-react";
import { DropdownMenuItem, DropdownMenuSeparator } from "./DropdownMenu";
import { UserMenu } from "./UserMenu";

const meta = {
  title: "Layout/UserMenu",
  component: UserMenu,
  tags: ["autodocs"],
  args: {
    displayName: "Alex Morgan",
    email: "alex.morgan@example.com",
    "aria-label": "Account menu",
    children: (
      <>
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
      </>
    ),
  },
  decorators: [
    (Story) => (
      <div className="flex justify-end p-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof UserMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongIdentity: Story = {
  args: {
    displayName: "Alexandra Morgan-Smith with a longer display name",
    email: "alexandra.morgan-smith-with-a-long-email-address@example.com",
  },
};

export const WithoutDisplayName: Story = {
  args: {
    displayName: "",
  },
};
