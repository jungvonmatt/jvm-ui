// @vitest-environment happy-dom
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./AlertDialog";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./Dialog";

function ProfileDialog() {
  return (
    <Dialog>
      <DialogTrigger>Open profile</DialogTrigger>
      <DialogContent overlayClassName="profile-overlay">
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>Change your profile details.</DialogDescription>
        <input aria-label="Display name" />
        <DialogClose>Done</DialogClose>
      </DialogContent>
    </Dialog>
  );
}

function DeleteProjectDialog() {
  return (
    <AlertDialog>
      <AlertDialogTrigger>Delete project</AlertDialogTrigger>
      <AlertDialogContent overlayClassName="delete-overlay">
        <AlertDialogTitle>Delete this project?</AlertDialogTitle>
        <AlertDialogDescription>
          This action cannot be undone.
        </AlertDialogDescription>
        <AlertDialogAction>Confirm deletion</AlertDialogAction>
        <AlertDialogCancel>Cancel</AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
  );
}

describe("Dialog", () => {
  it("focuses the first control and traps forward and backward keyboard navigation", async () => {
    const user = userEvent.setup();
    render(<ProfileDialog />);

    await user.click(screen.getByRole("button", { name: "Open profile" }));
    const input = screen.getByRole("textbox", { name: "Display name" });
    const close = screen.getByRole("button", { name: "Done" });
    expect(input).toHaveFocus();
    await user.tab();
    expect(close).toHaveFocus();
    await user.tab();
    expect(input).toHaveFocus();
    await user.tab({ shift: true });
    expect(close).toHaveFocus();
  });

  it("allows consumers to choose initial focus", async () => {
    const user = userEvent.setup();
    const closeRef = createRef<HTMLButtonElement>();
    render(
      <Dialog>
        <DialogTrigger>Open profile</DialogTrigger>
        <DialogContent
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            closeRef.current?.focus();
          }}
        >
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Change your profile details.</DialogDescription>
          <input aria-label="Display name" />
          <DialogClose ref={closeRef}>Done</DialogClose>
        </DialogContent>
      </Dialog>,
    );

    await user.click(screen.getByRole("button", { name: "Open profile" }));
    expect(closeRef.current).toHaveFocus();
  });

  it("dismisses on outside interaction and restores focus", async () => {
    const user = userEvent.setup();
    render(<ProfileDialog />);
    const trigger = screen.getByRole("button", { name: "Open profile" });
    await user.click(trigger);

    await user.click(document.getElementsByClassName("profile-overlay")[0]);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("constrains content to the viewport with contained scrolling", async () => {
    const user = userEvent.setup();
    render(<ProfileDialog />);
    await user.click(screen.getByRole("button", { name: "Open profile" }));
    expect(screen.getByRole("dialog")).toHaveClass(
      "w-[calc(100%-2rem)]",
      "max-h-[calc(100dvh-2rem)]",
      "overflow-y-auto",
      "overscroll-contain",
    );
  });

  it("closes with Escape and restores focus to the trigger", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger>Open profile</DialogTrigger>
        <DialogContent>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Change your profile details.</DialogDescription>
          <DialogClose>Done</DialogClose>
        </DialogContent>
      </Dialog>,
    );

    const trigger = screen.getByRole("button", { name: "Open profile" });
    await user.click(trigger);
    expect(screen.getByRole("dialog", { name: "Edit profile" })).toBeVisible();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("has no detectable violations when open", async () => {
    render(
      <Dialog defaultOpen>
        <DialogContent>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Change your profile details.</DialogDescription>
          <DialogClose>Done</DialogClose>
        </DialogContent>
      </Dialog>,
    );

    expect((await axe(screen.getByRole("dialog"))).violations).toEqual([]);
  });
});

describe("AlertDialog", () => {
  it("focuses cancellation first and traps keyboard navigation", async () => {
    const user = userEvent.setup();
    render(<DeleteProjectDialog />);
    await user.click(screen.getByRole("button", { name: "Delete project" }));

    const cancel = screen.getByRole("button", { name: "Cancel" });
    const action = screen.getByRole("button", { name: "Confirm deletion" });
    expect(cancel).toHaveFocus();
    await user.tab();
    expect(action).toHaveFocus();
    await user.tab({ shift: true });
    expect(cancel).toHaveFocus();
  });

  it("ignores outside interaction but closes with Escape and restores focus", async () => {
    const user = userEvent.setup();
    render(<DeleteProjectDialog />);
    const trigger = screen.getByRole("button", { name: "Delete project" });
    await user.click(trigger);

    await user.click(document.getElementsByClassName("delete-overlay")[0]);
    expect(screen.getByRole("alertdialog")).toBeVisible();
    await user.tab();
    expect(
      screen.getByRole("alertdialog").contains(document.activeElement),
    ).toBe(true);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("restores focus after cancellation and confirmation", async () => {
    const user = userEvent.setup();
    render(<DeleteProjectDialog />);
    const trigger = screen.getByRole("button", { name: "Delete project" });
    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(trigger).toHaveFocus();

    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: "Confirm deletion" }));
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("constrains content to the viewport and has no detectable accessibility violations", async () => {
    const user = userEvent.setup();
    render(<DeleteProjectDialog />);
    await user.click(screen.getByRole("button", { name: "Delete project" }));
    const dialog = screen.getByRole("alertdialog");
    expect(dialog).toHaveClass(
      "w-[calc(100%-2rem)]",
      "max-h-[calc(100dvh-2rem)]",
      "overflow-y-auto",
      "overscroll-contain",
    );
    expect((await axe(dialog)).violations).toEqual([]);
  });

  it("supports explicit cancellation and action", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(
      <AlertDialog>
        <AlertDialogTrigger>Delete project</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone.
          </AlertDialogDescription>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onAction}>Delete</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>,
    );

    await user.click(screen.getByRole("button", { name: "Delete project" }));
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Delete project" }));
    await user.click(screen.getByRole("button", { name: "Delete" }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });
});
