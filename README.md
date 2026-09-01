# @jungvonmatt/ui

Jung von Matt — React UI component library. Design-system primitives shared
across projects.

## Install

```bash
pnpm add @jungvonmatt/ui
```

Peer dependencies: `react` and `react-dom` (>=18).

## Usage

Import the package's Tailwind theme from your application stylesheet:

```css
@import "tailwindcss";
@import "@jungvonmatt/ui/theme.css";
```

```tsx
import { Button, Input, Card } from "@jungvonmatt/ui";

export function Example() {
  return (
    <Card>
      <Input placeholder="Name" />
      <Button variant="primary">Save</Button>
    </Card>
  );
}
```

### React Server Components

Use the same `@jungvonmatt/ui` import path in React 18 and Next.js App Router
applications. The package intentionally marks its root bundle with
`"use client"`, so importing any component creates a client boundary in a
React Server Component tree. Keep data fetching and static page composition
above that boundary, then pass serializable data to JvM UI components.

The package does not provide separate server and interactive entry points. This
keeps the integration contract predictable for generated and hand-authored
applications. Reassess the boundary only when a consuming application shows a
measurable client-bundle or hydration cost.

### Styling

The package supports Tailwind CSS v4. Import `@jungvonmatt/ui/theme.css` from
your Tailwind entry stylesheet. It includes the JvM design tokens, component
layer, and source scan for the packaged component utilities. Colors are
available as CSS custom properties and matching Tailwind color utilities:

`@jungvonmatt/ui/theme.css` also imports Tailwind Preflight. It globally resets
box sizing, margins, padding, borders, form controls, and typography defaults.
Import it once from the application root stylesheet and account for this global
style contract when integrating it into an existing application.

| Token                   | Value     |
| ----------------------- | --------- |
| `--color-ink`           | `#0a342d` |
| `--color-accent`        | `#00eb73` |
| `--color-accent-strong` | `#00cf65` |
| `--color-canvas`        | `#ffffff` |
| `--color-surface-soft`  | `#f1f4f3` |
| `--color-surface-mute`  | `#e6ebea` |

Semantic `error`, `warning`, `success`, and `info` states are available as
paired `--color-*-foreground` and `--color-*-surface` tokens. Shared
`--color-focus`, `--color-border`, `--color-disabled-foreground`, and
`--color-muted-foreground` tokens cover interaction states. See the packaged
styles documentation for values, intent, and contrast requirements.

```css
.notice {
  color: var(--color-ink);
  background: var(--color-surface-soft);
}
```

### Typography

The package includes the semantic type scale as CSS utilities:

| Class            | Size | Weight |
| ---------------- | ---- | ------ |
| `.text-display`  | 56px | 700    |
| `.text-headline` | 32px | 700    |
| `.text-title`    | 20px | 600    |
| `.text-body`     | 16px | 400    |
| `.text-small`    | 14px | 400    |

```tsx
<h1 className="text-display">Project overview</h1>
<h2 className="text-headline">Recent work</h2>
<p className="text-body">The semantic classes use the packaged type tokens.</p>
```

The underlying `--font-size-*`, `--font-body`, and color variables can be
overridden at `:root` when a product needs to adapt the theme.

### Fonts

The package does **not** bundle font files. The brand font (`Carloschi`) is a
licensed asset, so it is treated as consumer-provided. Out of the box components
fall back to `system-ui`, so they render correctly with no setup.

To use the brand font, do **one** of the following in your app:

1. **Declare the font** yourself (recommended). Provide the licensed files and an
   `@font-face`, using the family name the tokens expect:

   ```css
   @font-face {
     font-family: "Carloschi";
     src: url("/fonts/Carloschi.woff2") format("woff2");
     font-weight: 400 700;
     font-display: swap;
   }
   ```

2. **Override the token** to point at a font you already load:

   ```css
   :root {
     --font-family-sans: "YourFont", system-ui, sans-serif;
     --font-body: "YourFont", system-ui, sans-serif;
     --font-headline: "YourDisplayFont", "YourFont", system-ui, sans-serif;
   }
   ```

The repository keeps its licensed Storybook preview files under
`.storybook/public/fonts`. Package publication is restricted to `dist`, so
those preview assets are not included in the npm package. Consumers must still
provide font files covered by their own license.

## Development

```bash
pnpm install
pnpm storybook     # component workshop at http://localhost:6006
pnpm test          # unit tests (Vitest + Testing Library)
pnpm build         # tsup → dist (ESM + CJS + d.ts)
pnpm typecheck
```

Add a `*.stories.tsx` next to each component to develop it in isolation.

## Releases and support

User-facing changes use [Changesets](https://github.com/changesets/changesets):
run `pnpm changeset` with the change, then `pnpm version` when preparing a
release. Supported Node.js, React, TypeScript, Tailwind, browser, and framework
versions, plus the pre-1.0 stability and migration policies, are documented in
[docs/release-policy.md](docs/release-policy.md).

## Components (v1)

`Button`, `IconButton`, `Input`, `Textarea`, `Card`, `Badge`, `SelectableCard`,
`Field`, `Select`, `ColorField`, `Checkbox`, `Toggle`, `ToggleGroup`,
`DropdownMenu`.

- [Component API and usage](src/ui/README.md)
- [Styles, tokens, and typography](src/styles/README.md)

## AI-assisted development

The published package includes [`llms.txt`](llms.txt), a concise integration
guide for coding agents and language models. Consumer repositories can direct
their agents to:

```text
node_modules/@jungvonmatt/ui/llms.txt
```

The package also exposes the detailed references as
`@jungvonmatt/ui/components.md` and `@jungvonmatt/ui/styles.md`.
