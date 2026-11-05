// @vitest-environment happy-dom
import { act, createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Field } from "./Field";
import { SearchInput } from "./SearchInput";

describe("SearchInput", () => {
  it("forwards its ref, native name, and field label association", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <form aria-label="Offer search">
        <Field label="Search offers">
          <SearchInput
            ref={ref}
            name="q"
            value="offer"
            onValueChange={() => {}}
          />
        </Field>
      </form>,
    );

    const input = screen.getByRole("searchbox", { name: "Search offers" });
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute("name", "q");
    expect(
      new FormData(
        screen.getByRole("form", { name: "Offer search" }) as HTMLFormElement,
      ).get("q"),
    ).toBe("offer");
  });

  it("updates immediately and debounces the optional callback", () => {
    vi.useFakeTimers();
    const onValueChange = vi.fn();
    const onDebouncedChange = vi.fn();
    const renderSearch = (value: string) => (
      <SearchInput
        aria-label="Search"
        value={value}
        onValueChange={onValueChange}
        onDebouncedChange={onDebouncedChange}
      />
    );
    const { rerender } = render(renderSearch(""));

    fireEvent.change(screen.getByRole("searchbox", { name: "Search" }), {
      target: { value: "offers" },
    });
    expect(onValueChange).toHaveBeenCalledWith("offers");
    expect(onDebouncedChange).not.toHaveBeenCalled();
    rerender(renderSearch("offers"));

    act(() => vi.advanceTimersByTime(249));
    expect(onDebouncedChange).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(onDebouncedChange).toHaveBeenCalledWith("offers");
    vi.useRealTimers();
  });

  it("clears on Escape and with the optional clear button", () => {
    const onValueChange = vi.fn();
    render(
      <SearchInput
        aria-label="Search"
        value="offers"
        onValueChange={onValueChange}
        clearable
      />,
    );

    const input = screen.getByRole("searchbox", { name: "Search" });
    fireEvent.keyDown(input, { key: "Escape" });
    expect(onValueChange).toHaveBeenCalledWith("");

    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(onValueChange).toHaveBeenCalledTimes(2);
  });

  it("focuses with its shortcut outside editable controls and ignores modifiers", () => {
    render(
      <>
        <input aria-label="Other input" />
        <SearchInput
          aria-label="Search"
          value=""
          onValueChange={() => {}}
          shortcut="/"
        />
      </>,
    );

    const input = screen.getByRole("searchbox", { name: "Search" });
    fireEvent.keyDown(document.body, { key: "/", ctrlKey: true });
    expect(input).not.toHaveFocus();

    fireEvent.keyDown(screen.getByRole("textbox", { name: "Other input" }), {
      key: "/",
    });
    expect(input).not.toHaveFocus();

    fireEvent.keyDown(document.body, { key: "/" });
    expect(input).toHaveFocus();
  });
});
