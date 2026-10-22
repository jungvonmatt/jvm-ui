import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./Dialog";

const meta = {
  title: "Primitives/Dialog",
  component: Dialog,
  tags: ["autodocs"],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Edit profile</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>
          Update the details shown to your team.
        </DialogDescription>
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <DialogClose asChild>
            <Button>Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="primary">Save changes</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Read project guidelines</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Project guidelines</DialogTitle>
        <DialogDescription>
          Review the guidelines, then scroll to the action below. Resize the
          viewport to check the mobile layout.
        </DialogDescription>
        {Array.from({ length: 12 }, (_, index) => (
          <section key={index} className="mt-4">
            <h3 className="text-title">Guideline {index + 1}</h3>
            <p className="mt-2 text-body">
              Keep project information accurate, explain decisions clearly, and
              share updates with your team before making consequential changes.
            </p>
          </section>
        ))}
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <DialogClose asChild>
            <Button>Done</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  ),
};
