"use client";

import * as RAlertDialog from "@radix-ui/react-alert-dialog";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils.js";

export const AlertDialog = RAlertDialog.Root;
export const AlertDialogTrigger = RAlertDialog.Trigger;
export const AlertDialogPortal = RAlertDialog.Portal;
export const AlertDialogAction = RAlertDialog.Action;
export const AlertDialogCancel = RAlertDialog.Cancel;

export const AlertDialogOverlay = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof RAlertDialog.Overlay>
>(({ className, ...props }, ref) => (
  <RAlertDialog.Overlay
    ref={ref}
    className={cn("fixed inset-0 z-50 bg-ink/60", className)}
    {...props}
  />
));
AlertDialogOverlay.displayName = "AlertDialogOverlay";

export interface AlertDialogContentProps extends ComponentPropsWithoutRef<
  typeof RAlertDialog.Content
> {
  overlayClassName?: string;
}

export const AlertDialogContent = forwardRef<
  HTMLDivElement,
  AlertDialogContentProps
>(({ className, overlayClassName, ...props }, ref) => (
  <RAlertDialog.Portal>
    <AlertDialogOverlay className={overlayClassName} />
    <RAlertDialog.Content
      ref={ref}
      className={cn(
        "fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg max-h-[calc(100dvh-2rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain border border-hairline bg-canvas p-6 text-ink shadow-xl outline-none",
        className,
      )}
      {...props}
    />
  </RAlertDialog.Portal>
));
AlertDialogContent.displayName = "AlertDialogContent";

export const AlertDialogTitle = forwardRef<
  HTMLHeadingElement,
  ComponentPropsWithoutRef<typeof RAlertDialog.Title>
>(({ className, ...props }, ref) => (
  <RAlertDialog.Title
    ref={ref}
    className={cn("text-title", className)}
    {...props}
  />
));
AlertDialogTitle.displayName = "AlertDialogTitle";

export const AlertDialogDescription = forwardRef<
  HTMLParagraphElement,
  ComponentPropsWithoutRef<typeof RAlertDialog.Description>
>(({ className, ...props }, ref) => (
  <RAlertDialog.Description
    ref={ref}
    className={cn("mt-2 text-body text-ink/70", className)}
    {...props}
  />
));
AlertDialogDescription.displayName = "AlertDialogDescription";
