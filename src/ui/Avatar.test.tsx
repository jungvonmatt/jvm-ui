// @vitest-environment happy-dom
import { createRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { Avatar } from "./Avatar";

describe("Avatar", () => {
  it("renders initials with an accessible name and supports small sizing", async () => {
    const ref = createRef<HTMLSpanElement>();
    const { container } = render(
      <Avatar
        ref={ref}
        name="Ada Lovelace"
        size="small"
        data-testid="avatar"
        className="custom-avatar"
      />,
    );

    const avatar = screen.getByRole("img", { name: "Ada Lovelace" });
    expect(ref.current).toBe(avatar);
    expect(avatar).toHaveTextContent("AL");
    expect(avatar).toHaveClass("size-7", "rounded-full", "custom-avatar");
    expect(avatar).toHaveAttribute("data-testid", "avatar");
    expect((await axe(container)).violations).toEqual([]);
  });

  it("shows the image and falls back to initials if it fails to load", () => {
    const { rerender } = render(
      <Avatar name="Grace Hopper" src="/grace.png" />,
    );

    const image = screen.getByRole("img", { name: "Grace Hopper" }).querySelector("img");
    expect(image).toHaveAttribute("src", "/grace.png");
    expect(image).toHaveAttribute("alt", "");

    fireEvent.error(image!);
    expect(screen.getByRole("img", { name: "Grace Hopper" })).toHaveTextContent(
      "GH",
    );

    rerender(<Avatar name="Grace Hopper" src="/another-photo.png" />);
    expect(
      screen
        .getByRole("img", { name: "Grace Hopper" })
        .querySelector("img"),
    ).toHaveAttribute("src", "/another-photo.png");
  });

  it("forwards referrerPolicy to the image", () => {
    const { rerender } = render(
      <Avatar name="Grace Hopper" src="https://photos.example/grace.png" />,
    );
    const getImage = () =>
      screen.getByRole("img", { name: "Grace Hopper" }).querySelector("img");
    expect(getImage()).not.toHaveAttribute("referrerpolicy");

    rerender(
      <Avatar
        name="Grace Hopper"
        src="https://photos.example/grace.png"
        referrerPolicy="no-referrer"
      />,
    );
    expect(getImage()).toHaveAttribute("referrerpolicy", "no-referrer");
    expect(
      screen.getByRole("img", { name: "Grace Hopper" }),
    ).not.toHaveAttribute("referrerpolicy");
  });
});
