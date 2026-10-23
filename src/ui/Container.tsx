import {
  createElement,
  forwardRef,
  type ComponentPropsWithRef,
  type ComponentPropsWithoutRef,
  type ElementType,
  type ReactElement,
} from "react";
import { cn } from "../lib/utils.js";

export type ContainerProps<Tag extends ElementType = "div"> = {
  as?: Tag;
  fullWidth?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<Tag>, "as" | "fullWidth" | "className">;

const ContainerRoot = forwardRef<HTMLElement, ContainerProps<ElementType>>(
  ({ as: Tag = "div", fullWidth = false, className, ...props }, ref) =>
    createElement(Tag, {
      ...props,
      ref,
      className: cn("mx-auto px-6 py-12", !fullWidth && "max-w-6xl", className),
    }),
);
ContainerRoot.displayName = "Container";

export const Container = ContainerRoot as <Tag extends ElementType = "div">(
  props: ContainerProps<Tag> & { ref?: ComponentPropsWithRef<Tag>["ref"] },
) => ReactElement | null;
