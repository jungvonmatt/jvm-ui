import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../lib/utils.js";
import type { ButtonVariant } from "./Button.js";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** Required: icon-only buttons must carry an accessible label. */
  "aria-label": string;
}

const variantClass: Record<ButtonVariant, string> = {
  primary: "btn btn-primary btn-icon",
  secondary: "btn btn-secondary btn-icon",
  ghost: "btn btn-ghost btn-icon",
  danger: "btn btn-danger btn-icon",
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ variant = "ghost", className, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(variantClass[variant], className)}
      {...props}
    />
  ),
);
IconButton.displayName = "IconButton";
