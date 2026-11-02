import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils.js";

export interface PageHeaderProps extends ComponentPropsWithoutRef<"header"> {
  title: string;
  eyebrow?: string;
  description?: string;
}

export const PageHeader = forwardRef<HTMLElement, PageHeaderProps>(
  ({ title, eyebrow, description, children, className, ...props }, ref) => (
    <header
      ref={ref}
      className={cn(
        "flex min-w-0 flex-col gap-6 text-ink sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
      {...props}
    >
      <div className="min-w-0 space-y-2 wrap-break-word">
        {eyebrow && <p className="text-eyebrow">{eyebrow}</p>}
        <h1 className="text-headline">{title}</h1>
        {description && <p className="text-small opacity-70">{description}</p>}
      </div>
      {children != null && (
        <div className="flex max-w-full flex-wrap items-center gap-2 sm:shrink-0">
          {children}
        </div>
      )}
    </header>
  ),
);
PageHeader.displayName = "PageHeader";
