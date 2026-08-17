// @vitest-environment happy-dom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { ColorField } from "./ColorField";

describe("ColorField", () => {
  it("renders the current value in the hex input", () => {
    render(<ColorField id="bg" label="Background" value="#0a342d" onChange={() => {}} />);
    expect(screen.getByLabelText("Background")).toHaveValue("#0a342d");
  });

  it("calls onChange when the hex input is edited", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    // ColorField is controlled; wrap in a stateful harness so userEvent.type
    // sees the actual updated value instead of the stale prop on every keystroke.
    function Harness() {
      const [v, setV] = useState("#0a342d");
      return (
        <ColorField
          id="bg"
          label="Background"
          value={v}
          onChange={(next) => {
            setV(next);
            onChange(next);
          }}
        />
      );
    }
    render(<Harness />);
    const hex = screen.getByLabelText("Background");
    await user.clear(hex);
    await user.type(hex, "#ffffff");
    expect(onChange).toHaveBeenLastCalledWith("#ffffff");
  });
});

