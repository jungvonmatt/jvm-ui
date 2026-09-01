"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "../lib/utils.js";
import { useFieldControlProps } from "./Field.js";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      id,
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
      ...props
    },
    ref,
  ) => {
    const fieldProps = useFieldControlProps({
      id,
      "aria-describedby": describedBy,
      "aria-invalid": invalid,
    });

    return (
      <textarea
        ref={ref}
        className={cn("textarea", className)}
        {...fieldProps}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";
