"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../lib/utils.js";

export interface ToggleProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onChange" | "type"
> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** Required for a11y when no visible label wraps the control. */
  "aria-label"?: string;
}

/**
 * Boolean toggle (iOS-style switch). The avatar/round-shape exception in
 * DESIGN.md applies — switches read as physical controls and benefit from
 * the rounded affordance.
 */
export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  (
    { checked, onCheckedChange, disabled, className, onClick, ...props },
    ref,
  ) => (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={(e) => {
        onCheckedChange(!checked);
        onClick?.(e);
      }}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        "disabled:cursor-not-allowed disabled:opacity-50",
        checked ? "bg-accent" : "bg-border",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none inline-block h-5 w-5 rounded-full bg-canvas shadow-sm ring-0 transition-transform duration-200",
          checked ? "translate-x-5" : "translate-x-0",
        )}
      />
    </button>
  ),
);
Toggle.displayName = "Toggle";
