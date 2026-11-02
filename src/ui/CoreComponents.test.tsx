// @vitest-environment happy-dom
import { createRef, useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card } from "./Card";
import { Checkbox } from "./Checkbox";
import { Container } from "../index";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./DropdownMenu";
import { IconButton } from "./IconButton";
import { Input } from "./Input";
import { PageHeader } from "../index";
import { SelectableCard } from "./SelectableCard";
import { Textarea } from "./Textarea";
import { Toggle } from "./Toggle";
import { ToggleGroup } from "./ToggleGroup";

describe("Container", () => {
  it("defaults to a div with centered, constrained, padded content", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Container ref={ref} data-testid="container">
        Content
      </Container>,
    );

    const container = screen.getByTestId("container");
    expect(container.tagName).toBe("DIV");
    expect(container).toHaveClass("max-w-6xl", "mx-auto", "px-6", "py-12");
    expect(container).toHaveTextContent("Content");
    expect(ref.current).toBe(container);
  });

  it("removes only the max width when fullWidth is enabled", () => {
    render(<Container fullWidth data-testid="container" />);

    const container = screen.getByTestId("container");
    expect(container).not.toHaveClass("max-w-6xl");
    expect(container).toHaveClass("mx-auto", "px-6", "py-12");
    expect(container).not.toHaveAttribute("fullWidth");
  });

  it("supports custom tags, native props, refs, and class overrides", () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Container
        as="a"
        ref={ref}
        href="/projects"
        className="px-4 custom-container"
      >
        Projects
      </Container>,
    );

    const container = screen.getByRole("link", { name: "Projects" });
    expect(container).toHaveAttribute("href", "/projects");
    expect(container).not.toHaveAttribute("as");
    expect(container).toHaveClass(
      "max-w-6xl",
      "mx-auto",
      "px-4",
      "py-12",
      "custom-container",
    );
    expect(container).not.toHaveClass("px-6");
    expect(ref.current).toBe(container);
  });
});

describe("PageHeader", () => {
  it("renders the page title, supporting text, and action children", () => {
    render(
      <PageHeader
        title="Your Clippers"
        eyebrow="Dashboard"
        description="14 Clippers visible."
      >
        <Button>New</Button>
      </PageHeader>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Your Clippers" }),
    ).toHaveClass("text-headline", "font-headline");
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("14 Clippers visible.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "New" })).toBeInTheDocument();
  });

  it("omits optional content and forwards native props, className, and ref", async () => {
    const ref = createRef<HTMLElement>();
    render(
      <main>
        <PageHeader
          ref={ref}
          title="Projects"
          id="page-header"
          className="gap-4"
        />
      </main>,
    );

    const header = screen
      .getByRole("heading", { name: "Projects" })
      .closest("header")!;
    expect(ref.current).toBe(header);
    expect(header).toHaveAttribute("id", "page-header");
    expect(header).toHaveClass("gap-4");
    expect(header).not.toHaveClass("gap-6");
    expect(header.children).toHaveLength(1);
    expect(header.querySelector("p")).toBeNull();
    expect((await axe(header)).violations).toEqual([]);
  });
});

describe("Button and IconButton", () => {
  it("uses button semantics, forwards disabled state, and applies variants", () => {
    render(
      <>
        <Button variant="primary" disabled>
          Save
        </Button>
        <IconButton variant="danger" aria-label="Delete">
          X
        </IconButton>
      </>,
    );

    expect(screen.getByRole("button", { name: "Save" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute(
      "type",
      "button",
    );
    expect(screen.getByRole("button", { name: "Save" })).toHaveClass(
      "btn-primary",
    );
    expect(screen.getByRole("button", { name: "Delete" })).toHaveClass(
      "btn-danger",
      "btn-icon",
    );
  });
});

describe("Input and Textarea", () => {
  it("forwards refs and native attributes", () => {
    const inputRef = createRef<HTMLInputElement>();
    const textareaRef = createRef<HTMLTextAreaElement>();

    render(
      <>
        <Input
          ref={inputRef}
          aria-label="Name"
          required
          placeholder="Your name"
        />
        <Textarea ref={textareaRef} aria-label="Notes" rows={4} required />
      </>,
    );

    expect(inputRef.current).toBe(
      screen.getByRole("textbox", { name: "Name" }),
    );
    expect(inputRef.current).toHaveAttribute("placeholder", "Your name");
    expect(inputRef.current).toBeRequired();
    expect(textareaRef.current).toBe(
      screen.getByRole("textbox", { name: "Notes" }),
    );
    expect(textareaRef.current).toHaveAttribute("rows", "4");
    expect(textareaRef.current).toBeRequired();
  });
});

describe("Checkbox", () => {
  it("supports controlled and uncontrolled checked state and disabled state", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <>
        <Checkbox
          ariaLabel="Controlled"
          checked={false}
          onCheckedChange={onCheckedChange}
        />
        <Checkbox ariaLabel="Uncontrolled" defaultChecked />
        <Checkbox ariaLabel="Disabled" disabled />
      </>,
    );

    await user.click(screen.getByRole("checkbox", { name: "Controlled" }));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(
      screen.getByRole("checkbox", { name: "Uncontrolled" }),
    ).toBeChecked();

    await user.click(screen.getByRole("checkbox", { name: "Uncontrolled" }));
    expect(
      screen.getByRole("checkbox", { name: "Uncontrolled" }),
    ).not.toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Disabled" })).toBeDisabled();
  });
});

describe("Toggle", () => {
  it("changes state with keyboard activation and does not activate when disabled", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <>
        <Toggle
          checked={false}
          onCheckedChange={onCheckedChange}
          aria-label="Notifications"
        />
        <Toggle
          checked={false}
          onCheckedChange={onCheckedChange}
          aria-label="Disabled notifications"
          disabled
        />
      </>,
    );

    const toggle = screen.getByRole("switch", { name: "Notifications" });
    toggle.focus();
    await user.keyboard(" ");
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(toggle).toHaveAttribute("aria-checked", "false");

    await user.click(
      screen.getByRole("switch", { name: "Disabled notifications" }),
    );
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
  });
});

describe("ToggleGroup", () => {
  function ToggleGroupExample() {
    const [value, setValue] = useState("left");
    return (
      <ToggleGroup
        aria-label="Alignment"
        value={value}
        onValueChange={setValue}
        items={[
          { value: "left", label: "Left" },
          { value: "center", label: "Center" },
        ]}
      />
    );
  }

  it("uses a button-height track with full-height text and square icon items", () => {
    render(
      <ToggleGroup
        aria-label="View"
        value="text"
        onValueChange={() => {}}
        items={[
          { value: "text", label: "Text" },
          { value: "icon", label: "Icon", icon: <span aria-hidden>Icon</span> },
        ]}
      />,
    );

    expect(screen.getByRole("radiogroup", { name: "View" })).toHaveClass(
      "h-9.5",
    );
    expect(screen.getByRole("radio", { name: "Text" })).toHaveClass(
      "h-full",
      "items-center",
    );
    expect(screen.getByRole("radio", { name: "Icon" })).toHaveClass(
      "h-full",
      "aspect-square",
    );
  });

  it("changes selection with keyboard navigation and keeps one item selected", async () => {
    const user = userEvent.setup();
    render(<ToggleGroupExample />);

    const left = screen.getByRole("radio", { name: "Left" });
    const center = screen.getByRole("radio", { name: "Center" });
    expect(left).toHaveAttribute("data-state", "on");

    await user.click(left);
    await user.keyboard("{ArrowRight}");
    expect(center).toHaveFocus();
    await user.keyboard(" ");
    expect(center).toHaveAttribute("data-state", "on");

    await user.keyboard(" ");
    expect(center).toHaveAttribute("data-state", "on");
  });
});

describe("DropdownMenu", () => {
  it("supports keyboard navigation, selection, Escape, and trigger focus restoration", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onSelect={onSelect}>Edit</DropdownMenuItem>
          <DropdownMenuItem disabled>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole("button", { name: "Actions" });
    await user.click(trigger);
    const edit = screen.getByRole("menuitem", { name: "Edit" });
    await user.keyboard("{ArrowDown}");
    expect(edit).toHaveFocus();
    expect(screen.getByRole("menuitem", { name: "Delete" })).not.toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveFocus();

    await user.click(trigger);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});

describe("SelectableCard", () => {
  it("exposes selection semantics, forwards disabled state, and supports compact density", () => {
    render(
      <>
        <SelectableCard selected label="Selected option" />
        <SelectableCard selected={false} label="Disabled option" disabled />
        <SelectableCard
          selected
          label="Compact option"
          description="A smaller option"
          icon={<span aria-hidden>Icon</span>}
          density="compact"
        />
      </>,
    );

    expect(
      screen.getByRole("button", { name: "Selected option" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: "Disabled option" }),
    ).toBeDisabled();
    expect(
      screen.getByRole("button", {
        name: "Compact option A smaller option",
      }),
    ).toHaveClass("h-[4.5rem]", "items-center", "gap-2", "p-2");
    expect(screen.getByText("A smaller option")).toHaveClass(
      "text-xs",
      "leading-4",
    );
  });
});

describe("Badge and Card", () => {
  it("applies variants and forwards refs", () => {
    const badgeRef = createRef<HTMLSpanElement>();
    const cardRef = createRef<HTMLDivElement>();
    render(
      <>
        <Badge ref={badgeRef} tone="accent">
          New
        </Badge>
        <Card ref={cardRef} surface="hairline">
          Content
        </Card>
      </>,
    );

    expect(badgeRef.current).toHaveTextContent("New");
    expect(badgeRef.current).toHaveClass("bg-accent");
    expect(cardRef.current).toHaveTextContent("Content");
    expect(cardRef.current).toHaveClass("card-hairline");
  });
});

describe("accessibility", () => {
  it("has no detectable violations in representative form and selection controls", async () => {
    const { container } = render(
      <>
        <Input aria-label="Name" required />
        <Textarea aria-label="Notes" />
        <Checkbox ariaLabel="Accept terms" />
        <Toggle
          checked={false}
          onCheckedChange={() => {}}
          aria-label="Notifications"
        />
        <ToggleGroup
          aria-label="Alignment"
          value="left"
          onValueChange={() => {}}
          items={[
            { value: "left", label: "Left" },
            { value: "center", label: "Center" },
          ]}
        />
        <SelectableCard
          selected={false}
          label="Option"
          description="An available option"
        />
      </>,
    );

    expect((await axe(container)).violations).toEqual([]);
  });

  it("has no detectable violations in an open menu", async () => {
    const user = userEvent.setup();
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Edit</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    await user.keyboard("{ArrowDown}");
    expect((await axe(screen.getByRole("menu"))).violations).toEqual([]);
  });
});
