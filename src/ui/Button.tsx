import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "../lib/utils.js";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variantClass: Record<ButtonVariant, string> = {
  primary: "btn btn-primary",
  secondary: "btn btn-secondary",
  ghost: "btn btn-ghost",
  danger: "btn btn-danger",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "secondary", className, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(variantClass[variant], className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";
