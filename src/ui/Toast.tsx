"use client";

import * as RToast from "@radix-ui/react-toast";
import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils.js";

export const ToastProvider = RToast.Provider;

export type ToastProps = ComponentPropsWithoutRef<typeof RToast.Root>;

export const Toast = forwardRef<HTMLLIElement, ToastProps>(
  ({ className, ...props }, ref) => (
    <RToast.Root
      ref={ref}
      className={cn(
        "toast flex flex-col gap-3 border border-hairline bg-canvas p-4 text-ink wrap-anywhere outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        className,
      )}
      {...props}
    />
  ),
);
Toast.displayName = "Toast";

export const ToastViewport = forwardRef<
  HTMLOListElement,
  ComponentPropsWithoutRef<typeof RToast.Viewport>
>(({ className, ...props }, ref) => (
  <RToast.Viewport
    ref={ref}
    className={cn(
      "fixed bottom-0 right-0 z-50 m-0 flex max-h-dvh w-full max-w-sm list-none flex-col gap-3 overflow-y-auto overscroll-contain p-4 outline-none",
      className,
    )}
    {...props}
  />
));
ToastViewport.displayName = "ToastViewport";

export const ToastTitle = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof RToast.Title>
>(({ className, ...props }, ref) => (
  <RToast.Title
    ref={ref}
    className={cn("text-sm font-semibold", className)}
    {...props}
  />
));
ToastTitle.displayName = "ToastTitle";

export const ToastDescription = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<typeof RToast.Description>
>(({ className, ...props }, ref) => (
  <RToast.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
ToastDescription.displayName = "ToastDescription";

export const ToastAction = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof RToast.Action>
>(({ className, ...props }, ref) => (
  <RToast.Action
    ref={ref}
    className={cn("btn btn-secondary self-start", className)}
    {...props}
  />
));
ToastAction.displayName = "ToastAction";

export const ToastClose = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof RToast.Close>
>(({ className, ...props }, ref) => (
  <RToast.Close
    ref={ref}
    className={cn("btn btn-ghost self-start", className)}
    {...props}
  />
));
ToastClose.displayName = "ToastClose";
