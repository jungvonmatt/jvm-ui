import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "../lib/utils.js";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  surface?: "soft" | "canvas" | "hairline";
}

const surfaceClass: Record<NonNullable<CardProps["surface"]>, string> = {
  soft: "card",
  canvas: "card-canvas",
  hairline: "card-hairline",
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ surface = "soft", className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(surfaceClass[surface], className)}
      {...props}
    />
  ),
);
Card.displayName = "Card";
