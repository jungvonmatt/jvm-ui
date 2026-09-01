"use client";

import { cn } from "../lib/utils.js";

export interface ColorFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function ColorField({
  id,
  label,
  value,
  onChange,
  disabled,
  className,
}: ColorFieldProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <input
        type="color"
        aria-label={`${label} swatch`}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="color-swatch"
      />
      <input
        id={id}
        type="text"
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="input font-mono text-sm flex-1"
        placeholder="#000000"
        maxLength={7}
        spellCheck={false}
      />
    </div>
  );
}
