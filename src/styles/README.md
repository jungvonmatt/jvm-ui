# Styles

Design tokens, typography, and component styles shipped by
`@jungvonmatt/ui`.

## Setup

Choose one CSS entry point and import it once at the application root.

### Prebuilt CSS

Use the compiled stylesheet when the application does not process this
package with Tailwind CSS:

```tsx
import "@jungvonmatt/ui/styles.css";
```

This is the default and simplest setup. It contains the design tokens,
typography classes, component classes, and Tailwind utilities required by the
packaged components.

### Tailwind CSS v4 source

Applications that process dependencies with Tailwind CSS v4 can import the raw
theme source:

```css
@import "@jungvonmatt/ui/theme.css";
```

This entry contains the `@theme` definitions and component layer. Ensure the
application's Tailwind configuration scans any application code that uses JvM
utility classes. Do not import both package stylesheets.

## Color tokens

Colors are CSS custom properties first. Tailwind v4 generates matching color
utilities from the `@theme` block.

| Token                   | Value                    | Example utilities                | Intended use                              |
| ----------------------- | ------------------------ | -------------------------------- | ----------------------------------------- |
| `--color-ink`           | `#0a342d`                | `bg-ink`, `text-ink`             | Primary text and strong selected surfaces |
| `--color-accent`        | `#00eb73`                | `bg-accent`, `text-accent`       | Primary actions and active controls       |
| `--color-accent-strong` | `#00cf65`                | `bg-accent-strong`               | Hover and focus states                    |
| `--color-canvas`        | `#ffffff`                | `bg-canvas`, `text-canvas`       | Page and inset surfaces                   |
| `--color-surface-soft`  | `#f1f4f3`                | `bg-surface-soft`                | Inputs, cards, and secondary controls     |
| `--color-surface-mute`  | `#e6ebea`                | `bg-surface-mute`                | Hover and muted surfaces                  |
| `--color-hairline`      | `rgba(10, 52, 45, 0.08)` | `border-hairline`, `bg-hairline` | Subtle separators and edges               |
| `--color-hairline-dark` | `rgba(10, 52, 45, 0.4)`  | `border-hairline-dark`           | Higher-contrast structural edges          |
| `--color-soft`          | `#f1f4f3`                | `bg-soft`                        | Alias for `surface-soft`                  |

Status tokens use foreground and surface pairs. The default foreground colors
meet WCAG AA contrast for normal text on their paired surface and on canvas.

| State     | Foreground token              | Surface token              | Intended use                         |
| --------- | ----------------------------- | -------------------------- | ------------------------------------ |
| Error     | `--color-error-foreground`    | `--color-error-surface`    | Validation and destructive feedback  |
| Warning   | `--color-warning-foreground`  | `--color-warning-surface`  | Caution and attention-required states |
| Success   | `--color-success-foreground`  | `--color-success-surface`  | Successful and completed states      |
| Info      | `--color-info-foreground`     | `--color-info-surface`     | Neutral informational feedback       |

Shared interaction tokens keep component states themeable:

| Token                         | Intended use                              |
| ----------------------------- | ----------------------------------------- |
| `--color-disabled-foreground` | Disabled labels, values, and icons        |
| `--color-muted-foreground`    | Hints, placeholders, and secondary text  |
| `--color-border`              | Standard control and structural edges    |
| `--color-focus`               | Keyboard focus indicators                |

Keep status foreground and surface tokens paired when overriding them. Normal
text must retain at least a 4.5:1 contrast ratio; focus indicators and large
text must retain at least 3:1 against adjacent colors.

Use variables in authored CSS:

```css
.notice {
  color: var(--color-ink);
  background: var(--color-surface-soft);
  border-bottom: 1px solid var(--color-hairline);
}
```

Use generated utilities in JSX when the consuming application uses Tailwind:

```tsx
<div className="bg-surface-soft text-ink">Content</div>
```

## Typography

The package provides semantic type classes. They set the brand font stack,
size, weight, line height, letter spacing, and ink color.

| Class            | Size token             | Default           | Weight | Behavior                    |
| ---------------- | ---------------------- | ----------------- | ------ | --------------------------- |
| `.text-display`  | `--font-size-display`  | `3.5rem` / 56px   | 700    | Uppercase, 0.95 line height |
| `.text-headline` | `--font-size-headline` | `2rem` / 32px     | 700    | Uppercase, 1 line height    |
| `.text-title`    | `--font-size-title`    | `1.25rem` / 20px  | 600    | 1.2 line height             |
| `.text-body`     | `--font-size-body`     | `1rem` / 16px     | 400    | 1.5 line height             |
| `.text-small`    | `--font-size-small`    | `0.875rem` / 14px | 400    | 1.5 line height             |

```tsx
<h1 className="text-display">Project overview</h1>
<h2 className="text-headline">Recent work</h2>
<h3 className="text-title">Campaign status</h3>
<p className="text-body">Body content uses the standard reading size.</p>
<p className="text-small">Supporting metadata and captions.</p>
```

Body typography uses `--font-body`; display and headline styles use
`--font-headline`:

```css
:root {
  --font-body: "Carloschi", system-ui, -apple-system, sans-serif;
  --font-headline: "Carloschi Headline", "Carloschi", system-ui, sans-serif;
}
```

## Fonts

The package does not include font files. Carloschi is licensed and must be
provided by the consuming application.

This repository loads its preview-only copies from `.storybook/public/fonts`.
That directory is outside the published `dist` package.

```css
@font-face {
  font-family: "Carloschi";
  src: url("/fonts/Carloschi.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}
```

Without that declaration, the components fall back to the system font stack.
To use another loaded font, override both font tokens after the package import:

```css
:root {
  --font-family-sans: "Your Font", system-ui, sans-serif;
  --font-body: "Your Font", system-ui, sans-serif;
  --font-headline: "Your Display Font", "Your Font", system-ui, sans-serif;
}
```

## Customization

Override tokens after importing the package stylesheet. This keeps component
states and authored application styles aligned.

```css
@import "@jungvonmatt/ui/styles.css";

:root {
  --color-accent: #25f47f;
  --color-accent-strong: #00cf65;
  --font-size-title: 1.375rem;
}
```

Prefer token overrides to targeting component internals. The public component
props and variants are documented in [`../ui/README.md`](../ui/README.md).

## Internal component classes

The React components compose these classes. They are shipped in both CSS entry
points, but consumers should normally use component props rather than applying
these classes directly.

| Area          | Classes                                                                            |
| ------------- | ---------------------------------------------------------------------------------- |
| Buttons       | `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-danger`, `.btn-icon` |
| Form controls | `.input`, `.select`, `.textarea`, `.color-swatch`                                  |
| Cards         | `.card`, `.card-canvas`, `.card-hairline`                                          |

Utility classes passed through a component's `className` can make local layout
adjustments. Avoid overriding interaction states or recreating variants in
application code.

## Build output

The package build performs two style operations:

- Tailwind compiles and minifies `src/styles/theme.css` into `dist/styles.css`.
- The raw source is copied to `dist/theme.css` for Tailwind v4 consumers.

Both files are exported from `package.json` and included in the published npm
package.
