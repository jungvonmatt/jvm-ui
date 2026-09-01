"use client";

import { useState } from "react";
import { Toggle } from "@jungvonmatt/ui";

export function InteractiveControls({ initialChecked }) {
  const [checked, setChecked] = useState(initialChecked);

  return (
    <Toggle
      aria-label="Enable fixture control"
      checked={checked}
      onCheckedChange={setChecked}
    />
  );
}
