# @jungvonmatt/ui

Jung von Matt — React UI component library. Design-system primitives shared
across projects.

## Install

```bash
pnpm add @jungvonmatt/ui
```

Peer dependencies: `react` and `react-dom` (>=18).

## Usage

```tsx
import { Button, Input, Card } from "@jungvonmatt/ui";
// Bring in the design tokens + component styles once, at your app root:
import "@jungvonmatt/ui/styles.css";

export function Example() {
  return (
    <Card>
      <Input placeholder="Name" />
      <Button variant="primary">Save</Button>
    </Card>
  );
}
```

### Styling

Two CSS entry points are shipped:

- **`@jungvonmatt/ui/styles.css`** — prebuilt, self-contained. Import once if you
  do not run Tailwind yourself.
- **`@jungvonmatt/ui/theme.css`** — the raw `@theme` tokens + component layer for
  consumers who run Tailwind v4. `@import` it into your Tailwind entry and add the
  package to your content sources.

## Development

```bash
pnpm install
pnpm storybook     # component workshop at http://localhost:6006
pnpm test          # unit tests (Vitest + Testing Library)
pnpm build         # tsup → dist (ESM + CJS + d.ts) + compiled CSS
pnpm typecheck
```

Add a `*.stories.tsx` next to each component to develop it in isolation.

## Components (v1)

`Button`, `IconButton`, `Input`, `Textarea`, `Card`, `Badge`, `SelectableCard`,
`Field`, `Select`, `ColorField`, `Checkbox`, `Toggle`, `ToggleGroup`,
`DropdownMenu`.
