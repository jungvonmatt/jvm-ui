"use client";

import {
  createContext,
  useContext,
  useId,
  type AriaAttributes,
  type ReactNode,
} from "react";
import { cn } from "../lib/utils.js";

export interface FieldProps {
  label: string;
  labelAccessory?: ReactNode;
  htmlFor?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

interface FieldContextValue {
  controlId: string;
  describedBy?: string;
  invalid: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

interface FieldControlProps {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: AriaAttributes["aria-invalid"];
}

export function useFieldControlProps({
  id,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
}: FieldControlProps) {
  const field = useContext(FieldContext);

  return {
    id: id ?? field?.controlId,
    "aria-describedby":
      [field?.describedBy, ariaDescribedBy].filter(Boolean).join(" ") ||
      undefined,
    "aria-invalid": ariaInvalid ?? (field?.invalid || undefined),
  };
}

export function Field({
  label,
  labelAccessory,
  htmlFor,
  hint,
  error,
  children,
  className,
}: FieldProps) {
  const generatedId = useId();
  const controlId = htmlFor ?? `${generatedId}-control`;
  const hintId = hint ? `${generatedId}-hint` : undefined;
  const errorId = error ? `${generatedId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <FieldContext.Provider
      value={{ controlId, describedBy, invalid: Boolean(error) }}
    >
      <div className={cn("flex flex-col gap-1.5", className)}>
        <div className="flex items-center gap-1.5">
          <label
            htmlFor={controlId}
            className="uppercase opacity-60 text-xs text-ink font-medium tracking-[0.2em]"
          >
            {label}
          </label>
          {labelAccessory}
        </div>
        {children}
        {hint ? (
          <p id={hintId} className="text-xs text-muted-foreground">
            {hint}
          </p>
        ) : null}
        {error ? (
          <p id={errorId} className="text-xs text-error-foreground">
            {error}
          </p>
        ) : null}
      </div>
    </FieldContext.Provider>
  );
}
