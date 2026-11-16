# Styles

Design tokens, typography, and component styles shipped by
`@jungvonmatt/ui`.

## Setup

This package requires Tailwind CSS v4. Import the theme source from the
application's Tailwind stylesheet:

```css
@import "@jungvonmatt/ui/theme.css";
```

For an unbranded application, replace that import with:

```css
@import "@jungvonmatt/ui/whitelabel.css";
```

Import exactly one theme at the application root. Both contain the same
component styles, Tailwind reset, animations, and packaged-component scan.
`theme.css` preserves JvM colors, Carloschi fonts, and uppercase headlines.
`whitelabel.css` uses blue accents, neutral surfaces, system fonts, and sentence-case
headlines with a 700 weight and more relaxed line heights. Status colors remain
semantic: success is still green, errors red, warnings yellow, and information blue.
No separate React imports or runtime theme provider are needed.

The standard `theme.css` automatically follows the operating system's light or
dark preference. To let an application control the mode, set `data-theme` on
the document root:

```html
<html data-theme="dark">
```

Use `data-theme="light"` to force light mode. Omit the attribute to follow the
system preference. A frontend theme control can update this attribute on
`document.documentElement`; the package does not provide a theme provider or
toggle component.

Each theme contains the `@theme` definitions, component layer, and a source scan
for the packaged components. Add application source paths with `@source` when
the application uses JvM utilities in its own code.

### Global reset

Both theme entry points import Tailwind CSS and therefore include Tailwind
Preflight. This is a supported package contract: it globally normalizes box
sizing, margins, padding, borders, form controls, and typography defaults.
Import it once from the application's root Tailwind stylesheet and review its
effect on existing application styles. The package does not currently provide a
CSS-isolated entry point.

## Color tokens

Colors are CSS custom properties first. Tailwind v4 generates matching color
utilities from the `@theme` block. The following table describes the JvM theme.

| Token                   | Value                    | Example utilities                | Intended use                              |
| ----------------------- | ------------------------ | -------------------------------- | ----------------------------------------- |
| `--color-ink`           | `#0a342d`                | `bg-ink`, `text-ink`             | Primary text and strong selected surfaces |
| `--color-accent`        | `#00eb73`                | `bg-accent`, `text-accent`       | Primary actions and active controls       |
| `--color-accent-strong` | `#00cf65`                | `bg-accent-strong`               | Hover states                              |
| `--color-accent-foreground` | `var(--color-ink)`   | `text-accent-foreground`         | Text and indicators on accent surfaces    |
| `--color-canvas`        | `#ffffff`                | `bg-canvas`, `text-canvas`       | Page and inset surfaces                   |
| `--color-surface-soft`  | `#f8f8f8`                | `bg-surface-soft`                | Inputs, cards, and secondary controls     |
| `--color-surface-mute`  | `#e8e8e8`                | `bg-surface-mute`                | Hover and muted surfaces                  |
| `--color-hairline`      | `rgba(10, 52, 45, 0.08)` | `border-hairline`, `bg-hairline` | Subtle separators and edges               |
| `--color-hairline-dark` | `rgba(10, 52, 45, 0.4)`  | `border-hairline-dark`           | Higher-contrast structural edges          |
| `--color-soft`          | `#f0f0f0`                | `bg-soft`                        | Deeper soft backgrounds                   |

Status tokens use foreground and surface pairs. The default foreground colors
meet WCAG AA contrast for normal text on their paired surface and on canvas.

| State   | Foreground token             | Surface token             | Intended use                          |
| ------- | ---------------------------- | ------------------------- | ------------------------------------- |
| Error   | `--color-error-foreground`   | `--color-error-surface`   | Validation and destructive feedback   |
| Warning | `--color-warning-foreground` | `--color-warning-surface` | Caution and attention-required states |
| Success | `--color-success-foreground` | `--color-success-surface` | Successful and completed states       |
| Info    | `--color-info-foreground`    | `--color-info-surface`    | Neutral informational feedback        |

Shared interaction tokens keep component states themeable:

| Token                         | Intended use                            |
| ----------------------------- | --------------------------------------- |
| `--color-disabled-foreground` | Disabled labels, values, and icons      |
| `--color-muted-foreground`    | Hints, placeholders, and secondary text |
| `--color-border`              | Standard control and structural edges   |
| `--color-focus`               | Keyboard focus indicators               |

Keep status foreground and surface tokens paired when overriding them. Normal
text must retain at least a 4.5:1 contrast ratio; focus indicators and large
text must retain at least 3:1 against adjacent colors.

### Whitelabel defaults

The whitelabel theme changes the following tokens. All other colors, including
the canvas, soft surfaces, and semantic status pairs, are shared.

| Token                         | Value                       |
| ----------------------------- | --------------------------- |
| `--color-ink`                  | `#171717`                   |
| `--color-accent`               | `#2563eb`                   |
| `--color-accent-strong`        | `#1d4ed8`                   |
| `--color-accent-foreground`    | `#ffffff`                   |
| `--color-hairline`             | `rgba(23, 23, 23, 0.08)`    |
| `--color-hairline-dark`        | `rgba(23, 23, 23, 0.4)`     |
| `--color-disabled-foreground`  | `rgba(23, 23, 23, 0.38)`    |
| `--color-muted-foreground`     | `rgba(23, 23, 23, 0.62)`    |
| `--color-border`               | `rgba(23, 23, 23, 0.18)`    |
| `--color-focus`                | `#2563eb`                   |

Accent surfaces use `accent-foreground` for text and control indicators: white
on blue in the whitelabel theme, and ink on green in the JvM theme. When
customizing the palette, keep `accent-foreground` readable against both `accent`
and `accent-strong` (at least 4.5:1 for normal text). Both whitelabel blue
states meet this requirement; the white switch thumb also has at least 3:1
contrast against accent.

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
The defaults below describe the JvM theme; the whitelabel theme retains the
same sizes but uses system fonts and the headline settings listed afterward.

| Class            | Size token             | Default           | Weight | Behavior                    |
| ---------------- | ---------------------- | ----------------- | ------ | --------------------------- |
| `.text-display`  | `--font-size-display`  | `3.5rem` / 56px   | 900    | Uppercase, 0.95 line height |
| `.text-headline` | `--font-size-headline` | `2rem` / 32px     | 900    | Uppercase, 1 line height    |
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

Headline treatment is also configurable without overriding component selectors:

| Token                        | JvM          | Whitelabel |
| ---------------------------- | ------------ | ---------- |
| `--font-weight-headline`     | `900`        | `700`      |
| `--line-height-display`      | `0.95`       | `1.1`      |
| `--line-height-headline`     | `1`          | `1.2`      |
| `--text-transform-headline`  | `uppercase`  | `none`     |

## Fonts

`@jungvonmatt/ui/theme.css` bundles Carloschi body weights 300, 400, 450, 600,
and 700, plus the Carloschi Headline 900 weight. It declares each face with
`font-display: swap`, so no consumer `@font-face` setup is required.

`@jungvonmatt/ui/whitelabel.css` declares no font faces and references no
Carloschi assets. Its body, headline, and sans font tokens use
`system-ui, -apple-system, sans-serif`. The font files remain in the npm
package for users of the JvM theme; whitelabel apps do not load them.

To use another font, override the font tokens after the package import:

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
@import "@jungvonmatt/ui/theme.css";

:root {
  --color-accent: #25f47f;
  --color-accent-strong: #00cf65;
  --font-size-title: 1.375rem;
}
```

Prefer token overrides to targeting component internals. The public component
props and variants are documented in [`../ui/README.md`](../ui/README.md).

The same override mechanism works after importing `whitelabel.css`.
Changing the stylesheet does not change component content: `Logo` remains a
JvM asset, and `Header` retains JvM branding unless you supply its `brand` prop.
Use `brand={null}` for a product-only header or pass your own decorative logo.

## Internal component classes

The React components compose these classes. Consumers should normally use
component props rather than applying these classes directly.

| Area          | Classes                                                                            |
| ------------- | ---------------------------------------------------------------------------------- |
| Buttons       | `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-danger`, `.btn-icon` |
| Form controls | `.input`, `.select`, `.textarea`, `.color-swatch`                                  |
| Cards         | `.card`, `.card-canvas`, `.card-hairline`                                          |

`--control-height` (default `2.625rem`) sets one shared height for `Button`,
`Input`, `Select`, `SearchInput`, and `ToggleGroup` so they align in a row.
`IconButton` and `Textarea` keep their own sizes.

Utility classes passed through a component's `className` can make local layout
adjustments. Avoid overriding interaction states or recreating variants in
application code.

## Build output

`src/styles/theme.css` and `src/styles/whitelabel.css` are published as
`@jungvonmatt/ui/theme.css` and `@jungvonmatt/ui/whitelabel.css`. Both import
the internal shared `base.css`, which scans the published `dist/ui` modules so
Tailwind generates the utility classes used by the components. Applications
should import a public theme entry point rather than the internal base.
