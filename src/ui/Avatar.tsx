"use client";

import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type ImgHTMLAttributes,
} from "react";
import { cn } from "../lib/utils.js";

export interface AvatarProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "aria-label" | "children" | "role"
> {
  name: string;
  src?: string;
  referrerPolicy?: ImgHTMLAttributes<HTMLImageElement>["referrerPolicy"];
  size?: "default" | "small";
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0] ?? "")
    .join("")
    .toUpperCase();
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  (
    { name, src, referrerPolicy, size = "default", className, ...props },
    ref,
  ) => {
    const [failedSrc, setFailedSrc] = useState<string>();
    const showImage = Boolean(src) && failedSrc !== src;

    return (
      <span
        ref={ref}
        role="img"
        aria-label={name}
        className={cn(
          "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-mute text-ink font-semibold leading-none",
          size === "small" ? "size-7 text-[10px]" : "size-10 text-xs",
          className,
        )}
        {...props}
      >
        {showImage ? (
          <img
            src={src}
            alt=""
            aria-hidden="true"
            referrerPolicy={referrerPolicy}
            className="size-full object-cover"
            onError={() => {
              if (src) setFailedSrc(src);
            }}
          />
        ) : (
          getInitials(name)
        )}
      </span>
    );
  },
);
Avatar.displayName = "Avatar";
