import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "../lib/utils.js";

export type BadgeTone = "soft" | "ink" | "accent" | "canvas";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const toneClass: Record<BadgeTone, string> = {
  soft: "bg-surface-soft text-ink",
  ink: "bg-ink text-canvas",
  accent: "bg-accent text-accent-foreground",
  canvas: "bg-canvas text-ink",
};

/**
 * Small status / metadata pill. Fully rounded (the rounded-full exception
 * documented in DESIGN.md alongside avatars). Sentence case.
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ tone = "soft", className, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold leading-none align-middle",
        toneClass[tone],
        className,
      )}
      {...props}
    />
  ),
);
Badge.displayName = "Badge";
