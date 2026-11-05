import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "../lib/utils.js";

export interface FilterBarProps
  extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
  start?: ReactNode;
  end?: ReactNode;
  filters?: ReactNode;
}

export const FilterBar = forwardRef<HTMLDivElement, FilterBarProps>(
  ({ start, end, filters, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col gap-3", className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        {start != null && (
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {start}
          </div>
        )}
        {end != null && (
          <div className="ms-auto flex min-w-0 flex-wrap items-center gap-2">
            {end}
          </div>
        )}
      </div>
      {filters != null && (
        <div className="flex flex-wrap items-center gap-2 border-t border-hairline pt-3">
          {filters}
        </div>
      )}
    </div>
  ),
);
FilterBar.displayName = "FilterBar";
