"use client";

import * as RDialog from "@radix-ui/react-dialog";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils.js";

export const Dialog = RDialog.Root;
export const DialogTrigger = RDialog.Trigger;
export const DialogPortal = RDialog.Portal;
export const DialogClose = RDialog.Close;

export const DialogOverlay = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof RDialog.Overlay>
>(({ className, ...props }, ref) => (
  <RDialog.Overlay
    ref={ref}
    className={cn("fixed inset-0 z-50 bg-ink/60", className)}
    {...props}
  />
));
DialogOverlay.displayName = "DialogOverlay";

export interface DialogContentProps extends ComponentPropsWithoutRef<
  typeof RDialog.Content
> {
  overlayClassName?: string;
}

export const DialogContent = forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, overlayClassName, ...props }, ref) => (
    <RDialog.Portal>
      <DialogOverlay className={overlayClassName} />
      <RDialog.Content
        ref={ref}
        className={cn(
          "fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg max-h-[calc(100dvh-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain border border-hairline bg-canvas p-6 text-ink shadow-xl outline-none",
          className,
        )}
        {...props}
      />
    </RDialog.Portal>
  ),
);
DialogContent.displayName = "DialogContent";

export const DialogTitle = forwardRef<
  HTMLHeadingElement,
  ComponentPropsWithoutRef<typeof RDialog.Title>
>(({ className, ...props }, ref) => (
  <RDialog.Title ref={ref} className={cn("text-title", className)} {...props} />
));
DialogTitle.displayName = "DialogTitle";

export const DialogDescription = forwardRef<
  HTMLParagraphElement,
  ComponentPropsWithoutRef<typeof RDialog.Description>
>(({ className, ...props }, ref) => (
  <RDialog.Description
    ref={ref}
    className={cn("mt-2 text-body text-ink/70", className)}
    {...props}
  />
));
DialogDescription.displayName = "DialogDescription";
