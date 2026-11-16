# @jungvonmatt/ui

A React UI component library. Design-system primitives for on-brand applications, intended for use within AI-driven product development workflows.

## Install

```bash
pnpm add @jungvonmatt/ui
```

Peer dependencies: `react` and `react-dom` (>=18).

## Usage

Import the package's Tailwind theme from your application stylesheet:

```css
@import "@jungvonmatt/ui/theme.css";
```

For a neutral, unbranded appearance, use this instead:

```css
@import "@jungvonmatt/ui/whitelabel.css";
```

Import exactly one theme. Both support the same React components and tokens.
The whitelabel theme uses blue accents, neutral surfaces, system fonts, and sentence-case
headings without declaring or loading Carloschi fonts. Semantic status colors
(such as success green and error red) remain available.
The standard `theme.css` follows the operating system's light or dark preference
by default. Set `data-theme="light"` or `data-theme="dark"` on the document's
`<html>` element to let an application control the mode; omit it to use the
system preference.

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

For a whitelabel application header, pass `brand={null}` to show only the product
name, or supply your own decorative logo through `brand`. Omitting the prop
preserves the JvM logo regardless of the selected CSS theme:

```tsx
import { Header } from "@jungvonmatt/ui";

<Header productName="Workspace" homeHref="/" brand={null} />;
```

### React Server Components

Continue importing every component from `@jungvonmatt/ui` in React and Next.js
App Router applications. Presentational components, including `Badge`, `Card`,
`Logo`, `Button`, `IconButton`, and the native `Table` components, can render directly in Server Components.
Interactive controls such as `Field`, `Input`, `Select`, `Checkbox`, and
`Toggle` provide their own client boundaries. Pass only serializable props from
a Server Component to those interactive controls.

### Styling

The package supports Tailwind CSS v4. Import `@jungvonmatt/ui/theme.css` from
your Tailwind entry stylesheet. It includes the JvM design tokens, component
layer, and source scan for the packaged component utilities. Colors are
available as CSS custom properties and matching Tailwind color utilities:

The standard theme follows the user's system light or dark preference
automatically. To let an application control the mode, set `data-theme` on the
document root. A frontend theme control can update this attribute; no theme
provider or toggle component is included.

```html
<html data-theme="dark">
```

Use `data-theme="light"` to force light mode. Remove the attribute to follow the
system preference again.

`@jungvonmatt/ui/theme.css` also imports Tailwind Preflight. It globally resets
box sizing, margins, padding, borders, form controls, and typography defaults.
Import it once from the application root stylesheet and account for this global
style contract when integrating it into an existing application.

The same Tailwind v4, component scanning, and global reset contract applies to
`@jungvonmatt/ui/whitelabel.css`. The values below describe the JvM theme.

| Token                   | Value     |
| ----------------------- | --------- |
| `--color-ink`           | `#0a342d` |
| `--color-accent`        | `#00eb73` |
| `--color-accent-strong` | `#00cf65` |
| `--color-canvas`        | `#ffffff` |
| `--color-surface-soft`  | `#f8f8f8` |
| `--color-surface-mute`  | `#e8e8e8` |
| `--color-soft`          | `#f0f0f0` |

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
| `.text-display`  | 56px | 900    |
| `.text-headline` | 32px | 900    |
| `.text-title`    | 20px | 600    |
| `.text-body`     | 16px | 400    |
| `.text-small`    | 14px | 400    |

```tsx
<h1 className="text-display">Project overview</h1>
<h2 className="text-headline">Recent work</h2>
<p className="text-body">The semantic classes use the packaged type tokens.</p>
```

The underlying `--font-size-*`, `--font-body`, `--font-headline`, and color
variables can be overridden at `:root` when a product needs to adapt the theme.

### Fonts

The package bundles Carloschi body and headline WOFF2 files. Importing
`@jungvonmatt/ui/theme.css` loads them automatically with `font-display: swap`;
no consumer font setup is required.

The whitelabel stylesheet uses system fonts and contains no font-face
declarations. The npm package still includes the JvM font files for consumers
of the standard theme, but the whitelabel stylesheet does not reference them.

Override the font tokens after importing the package stylesheet when an
application needs another family:

```css
:root {
  --font-family-sans: "YourFont", system-ui, sans-serif;
  --font-body: "YourFont", system-ui, sans-serif;
  --font-headline: "YourDisplayFont", "YourFont", system-ui, sans-serif;
}
```

## Development

```bash
pnpm install
pnpm storybook     # component workshop at http://localhost:6006
pnpm test          # unit tests (Vitest + Testing Library)
pnpm build         # tsup → dist (ESM + CJS + d.ts)
pnpm typecheck
```

Add a `*.stories.tsx` next to each component to develop it in isolation.

Storybook starts with **Design System**, followed by **Foundations** with
**Colors** and **Typography** pages.
**Primitives** starts with an **Overview** of the component examples.
**White-Label / Overview** explains the neutral theme setup and shows the same
interactive primitives, typography, and a product-only header using the actual
whitelabel stylesheet. Theme styles are isolated per story, including portalled
menus; switching back to other stories restores the standard JvM theme.
The **Design System** page covers setup, navigation, component conventions,
accessibility, token customization, React Server Components, and references.
It sits in the **Design System** group as **Overview**. The **Form Example**
group follows **Primitives** and contains the **Project settings** form.

### Packed consumer checks

Run the complete Next.js integration check with Node.js 22 or later:

```bash
pnpm exec playwright install chromium # install the test browser once
pnpm test:rsc
```

This builds and packs the library, installs it into a temporary clean Next.js
App Router application, and production-builds the app with Tailwind CSS v4.
Chromium checks the theme, reset, bundled font loading, hydration, form
validation and submission, and header and dialog usability on narrow and short
viewports. The server-rendered Header composes client Navigation, AppSwitcher, and UserMenu
controls, with Next.js link navigation, active-route updates, account actions,
and keyboard focus restoration verified against the packed package.
Browser errors and failed asset requests fail the check.

The test server and temporary application are cleaned up after the run. Failed
browser checks save screenshots and traces in `test-results/consumer`; CI
uploads that directory for diagnosis. To inspect a trace, run
`pnpm exec playwright show-trace <path-to-trace.zip>`.

## Releases and support

User-facing changes use [Changesets](https://github.com/changesets/changesets):
run `pnpm changeset` with the change, then `pnpm run version` when preparing a
release. Supported Node.js, React, TypeScript, Tailwind, browser, and framework
versions, plus the pre-1.0 stability and migration policies, are documented in
[docs/release-policy.md](docs/release-policy.md).

## Components (v1)

`Button`, `IconButton`, `Input`, `Textarea`, `Card`, `Badge`, `Avatar`,
`SelectableCard`,
`Field`, `Select`, `Combobox`, `Command`, `ColorField`, `Checkbox`, `RadioGroup`, `RadioGroupItem`, `Toggle`, `ToggleGroup`,
`DropdownMenu`, `AppSwitcher`, `UserMenu`, `Navigation`, `Header`, `ToastProvider`, `Toast`,
`ToastViewport`, `ToastTitle`, `ToastDescription`, `ToastAction`, `ToastClose`.

- [Component API and usage](src/ui/README.md)
- [Styles, tokens, and typography](src/styles/README.md)

## AI-assisted development

The published package includes [`AGENTS.md`](AGENTS.md), a concise integration
guide for coding agents and language models. Consumer repositories can direct
their agents to:

```text
node_modules/@jungvonmatt/ui/AGENTS.md
```

The package also exposes the detailed references as
`@jungvonmatt/ui/components.md` and `@jungvonmatt/ui/styles.md`.
