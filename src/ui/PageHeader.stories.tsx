import type { Meta, StoryObj } from "@storybook/react-vite";
import { Plus } from "lucide-react";
import { Button } from "./Button";
import { PageHeader } from "./PageHeader";

const meta = {
  title: "Layout/PageHeader",
  component: PageHeader,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    eyebrow: "Dashboard",
    title: "Your Clippers",
    description: "Hi Alastair Langridge - 14 Clippers visible.",
    children: (
      <Button>
        <Plus aria-hidden className="size-4" />
        New
      </Button>
    ),
  },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TitleOnly: Story = {
  args: { eyebrow: undefined, description: undefined, children: undefined },
};

export const MultipleActions: Story = {
  args: {
    children: (
      <>
        <Button variant="secondary">Export</Button>
        <Button>
          <Plus aria-hidden className="size-4" />
          New
        </Button>
      </>
    ),
  },
};

export const LongText: Story = {
  args: {
    title: "Projects shared across your teams and workspaces",
    description:
      "Review active projects, archived work, and recent updates from your collaborators.",
  },
};
