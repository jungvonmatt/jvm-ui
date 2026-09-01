"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "../lib/utils.js";
import { useFieldControlProps } from "./Field.js";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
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
      <input
        ref={ref}
        type={type}
        className={cn("input", className)}
        {...fieldProps}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";
