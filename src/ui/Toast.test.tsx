import { createRef, useState } from "react";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import {
  Button,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "../index";

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <ToastProvider duration={Infinity}>
      <Button onClick={() => setOpen(true)}>Save changes</Button>
      <Toast open={open} onOpenChange={setOpen}>
        <ToastTitle>Changes saved</ToastTitle>
        <ToastDescription>Your project is up to date.</ToastDescription>
        <ToastClose>Dismiss</ToastClose>
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}

describe("Toast", () => {
  it("supports controlled state, dismissal, and reopening without stealing focus", async () => {
    const user = userEvent.setup();
    render(<Example />);
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    const trigger = screen.getByRole("button", { name: "Save changes" });
    await user.click(trigger);
    expect(await screen.findByRole("listitem")).toHaveTextContent("Changes saved");
    expect(await screen.findByRole("status")).toHaveAttribute("aria-live", "assertive");
    expect(trigger).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    await user.click(trigger);
    expect(await screen.findByRole("listitem")).toBeVisible();
  });

  it("preserves the viewport hotkey and Escape dismissal", async () => {
    const user = userEvent.setup();
    render(<Example />);
    await user.click(screen.getByRole("button", { name: "Save changes" }));
    fireEvent.keyDown(document, { key: "F8", code: "F8" });
    expect(screen.getByRole("list")).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("listitem")).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });

  it("runs an action and dismisses the toast with asChild composition", async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(
      <ToastProvider duration={Infinity}>
        <Toast defaultOpen>
          <ToastTitle>Project archived</ToastTitle>
          <ToastAction altText="Restore from archived projects" asChild>
            <Button onClick={onAction}>Undo</Button>
          </ToastAction>
        </Toast>
        <ToastViewport />
      </ToastProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Undo" }));
    expect(onAction).toHaveBeenCalledOnce();
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });

  it("uses the provider duration and supports a per-toast override", async () => {
    render(
      <ToastProvider duration={40}>
        <Toast defaultOpen><ToastTitle>Short notification</ToastTitle></Toast>
        <Toast defaultOpen duration={Infinity}>
          <ToastTitle>Persistent notification</ToastTitle>
        </Toast>
        <ToastViewport />
      </ToastProvider>,
    );
    await waitFor(() =>
      expect(screen.queryByText("Short notification")).not.toBeInTheDocument(),
    );
    expect(screen.getByRole("listitem")).toHaveTextContent("Persistent notification");
  });

  it("preserves swipe gestures and exposes the translation variables", () => {
    const onSwipeEnd = vi.fn();
    render(
      <ToastProvider duration={Infinity}>
        <Toast defaultOpen onSwipeEnd={onSwipeEnd}>
          <ToastTitle>Changes saved</ToastTitle>
        </Toast>
        <ToastViewport />
      </ToastProvider>,
    );
    const toast = screen.getByRole("listitem");
    Object.defineProperties(toast, {
      setPointerCapture: { value: vi.fn() },
      hasPointerCapture: { value: () => false },
    });
    fireEvent.pointerDown(toast, { button: 0, clientX: 0, clientY: 0, pointerId: 1 });
    fireEvent.pointerMove(toast, { clientX: 20, clientY: 0, pointerId: 1 });
    fireEvent.pointerMove(toast, { clientX: 100, clientY: 0, pointerId: 1 });
    expect(toast).toHaveAttribute("data-swipe", "move");
    expect(toast.style.getPropertyValue("--radix-toast-swipe-move-x")).toBe("100px");
    fireEvent.pointerUp(toast, { clientX: 100, clientY: 0, pointerId: 1 });
    expect(onSwipeEnd).toHaveBeenCalledOnce();
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });

  it("pauses and resumes the auto-dismiss timer on pointer interaction", () => {
    vi.useFakeTimers();
    try {
      const onPause = vi.fn();
      const onResume = vi.fn();
      render(
        <ToastProvider duration={1000}>
          <Toast defaultOpen onPause={onPause} onResume={onResume}>
            <ToastTitle>Changes saved</ToastTitle>
          </Toast>
          <ToastViewport data-testid="viewport" />
        </ToastProvider>,
      );
      act(() => vi.advanceTimersByTime(100));
      fireEvent.pointerMove(screen.getByTestId("viewport"));
      expect(onPause).toHaveBeenCalledOnce();
      act(() => vi.advanceTimersByTime(2000));
      expect(screen.getByRole("listitem")).toBeInTheDocument();
      fireEvent.pointerLeave(screen.getByRole("region"));
      expect(onResume).toHaveBeenCalledOnce();
      act(() => vi.advanceTimersByTime(1000));
      expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("forwards refs, native props, class overrides, and localized labels", async () => {
    const root = createRef<HTMLLIElement>();
    const viewport = createRef<HTMLOListElement>();
    const title = createRef<HTMLDivElement>();
    const description = createRef<HTMLDivElement>();
    const action = createRef<HTMLButtonElement>();
    const close = createRef<HTMLButtonElement>();
    const { container } = render(
      <ToastProvider duration={Infinity} label="Update">
        <Toast ref={root} className="p-6 custom-toast" data-testid="toast">
          <ToastTitle ref={title} className="custom-title">Saved</ToastTitle>
          <ToastDescription ref={description} className="custom-description">
            Project updated.
          </ToastDescription>
          <ToastAction ref={action} altText="Undo in history" className="custom-action">
            Undo
          </ToastAction>
          <ToastClose ref={close} className="custom-close">Close</ToastClose>
        </Toast>
        <ToastViewport ref={viewport} label="Updates ({hotkey})" className="max-w-lg" />
      </ToastProvider>,
    );
    expect(root.current).toBe(screen.getByTestId("toast"));
    expect(root.current).toHaveClass("p-6", "custom-toast", "bg-canvas", "border-hairline");
    expect(root.current).not.toHaveClass("p-4");
    expect(viewport.current).toHaveClass("max-w-lg");
    expect(viewport.current).not.toHaveClass("max-w-sm");
    expect(title.current).toHaveClass("custom-title");
    expect(description.current).toHaveClass("custom-description");
    expect(action.current).toHaveClass("btn-secondary", "custom-action");
    expect(close.current).toHaveClass("btn-ghost", "custom-close");
    expect(screen.getByRole("region", { name: "Updates (F8)" })).toBeVisible();
    await act(async () => {
      expect((await axe(container)).violations).toEqual([]);
    });
  });
});
