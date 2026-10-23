import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { X } from "lucide-react";
import { Button } from "./Button";
import { IconButton } from "./IconButton";
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "./Toast";

const meta = {
  title: "Primitives/Toast",
  component: Toast,
  tags: ["autodocs"],
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

function ToastExample({ withAction = false, longContent = false }) {
  const [open, setOpen] = useState(false);
  const [undone, setUndone] = useState(false);

  return (
    <ToastProvider>
      <Button
        onClick={() => {
          setUndone(false);
          setOpen(true);
        }}
      >
        {withAction ? "Archive project" : "Save changes"}
      </Button>
      {undone && <p className="mt-3 text-body">Project restored.</p>}
      <Toast open={open} onOpenChange={setOpen}>
        <div className="flex items-start justify-between gap-3">
          <ToastTitle>
            {withAction ? "Project archived" : "Changes saved"}
          </ToastTitle>
          <ToastClose asChild>
            <IconButton aria-label="Dismiss notification">
              <X className="size-4" aria-hidden />
            </IconButton>
          </ToastClose>
        </div>
        <ToastDescription>
          {longContent
            ? "Your changes to the international campaign planning project have been saved. Everyone on your team can now see the updated schedule, project details, and attached documents."
            : withAction
              ? "The project is no longer shown in your active projects."
              : "Your team can now see the updated project details."}
        </ToastDescription>
        {withAction && (
          <ToastAction
            altText="Restore the project from the archived projects page"
            onClick={() => setUndone(true)}
          >
            Undo
          </ToastAction>
        )}
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}

export const Default: Story = {
  render: () => <ToastExample />,
};

export const WithAction: Story = {
  render: () => <ToastExample withAction />,
};

export const LongContent: Story = {
  render: () => <ToastExample longContent />,
};

export const Stacked: Story = {
  render: () => (
    <ToastProvider duration={Infinity}>
      {["Project created", "Team invited", "Files uploaded"].map((title) => (
        <Toast key={title} defaultOpen>
          <ToastTitle>{title}</ToastTitle>
          <ToastDescription>
            Your workspace is up to date.
          </ToastDescription>
          <ToastClose>Dismiss</ToastClose>
        </Toast>
      ))}
      <ToastViewport />
    </ToastProvider>
  ),
};
