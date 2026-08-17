import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export interface FieldProps {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function Field({ label, htmlFor, hint, error, children, className }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-[#b91c1c]">{error}</p>
      ) : hint ? (
        <p className="text-xs text-ink/60">{hint}</p>
      ) : null}
    </div>
  );
}
