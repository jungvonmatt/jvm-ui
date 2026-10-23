# Changelog

## 0.4.0

### Minor Changes

- bdeea62: Add Radix-based TooltipProvider, Tooltip, TooltipTrigger, and TooltipContent
  primitives with accessible hover and keyboard behaviour. Add a Field
  labelAccessory slot for help buttons beside labels, and a complete settings-form
  example in Storybook. Export HelpTooltip as the shared info-button and tooltip
  composition for consistent field help across consumer applications.
- 7e8c7d2: Add composable Radix Toast primitives with on-brand styling, a responsive
  notification viewport, accessible announcements, actions, and dismissal.
  Include slide-in, fade-out, and swipe animations that respect reduced-motion
  preferences.
- e17966f: Add a server-compatible Container with centered, padded content, a fullWidth
  option, className overrides, and a polymorphic as prop with typed native props
  and refs.

### Patch Changes

- e1b3ee3: Use neutral surface colors: set `--color-surface-soft` to `#f8f8f8` and
  `--color-surface-mute` to `#e8e8e8` for matching hover and muted surfaces.
  Set `--color-soft` to `#f0f0f0` to remove its blue tint as well.
- 003f6fa: Keep ToggleGroup font weight consistent across selected and unselected states
  to prevent dimension changes when switching selections.

## 0.3.0

### Minor Changes

- bffa316: Add name and required props and a forwarded trigger ref to Select. Add name,
  value, required, and standard ARIA attributes to Checkbox while preserving
  existing state and labeling APIs.

  Connect Checkbox to Field so labels, supporting text, and invalid state are
  associated automatically while preserving explicit IDs and ARIA overrides.
- bbddae3: Refresh the default surface palette with coordinated blue-gray shades and
  stronger separation between background layers:

  - Change `--color-surface-soft` from `#f1f4f3` to `#f0f4f9`.
  - Change `--color-soft` from `#f1f4f3` to `#e4ebf4`, making it a distinct, deeper
    shade rather than an alias for `surface-soft`.
  - Change `--color-surface-mute` from `#e6ebea` to `#d5dfec`.

  These changes affect components and utilities using the default tokens.
  Applications can override the tokens to retain their previous surface colors.
  Update the token documentation and Storybook palette to match.
- b5a01ed: Add shared application-layout components exported from the package root:

  - Header provides JvM branding, a product-name home link, responsive navigation
    and account-menu slots, and an optional custom brand-link renderer. It remains
    compatible with React Server Components.
  - Navigation is a client component with app-supplied items and pathname,
    nested-route active states, accessible link styling, and an optional custom
    link renderer for client-side routers.
  - UserMenu is a client component with a responsive initials trigger, an identity
    section, and app-supplied dropdown items for account links and actions.

  Keep routing, authentication, and translations in consuming applications.
  Include component documentation, Storybook examples, and accessibility and
  interaction regression tests.

### Patch Changes

- 3937bda: Constrain Dialog and AlertDialog content to the dynamic viewport height and
  allow long content to scroll internally on small screens. Document responsive
  layout and focus behavior, add long-content stories, and cover keyboard focus,
  dismissal, and restoration with regression tests.

## 0.2.0

### Minor Changes

- f29c579: Remove raw component source files from the published package. Tailwind now scans
  the compiled component modules instead.

## 0.1.1

### Patch Changes

- 04d63ac: Improve Next.js React Server Component compatibility by retaining per-component client boundaries while keeping presentational root exports server-compatible.
- 15fbbda: Bundle Carloschi body and headline WOFF2 files with the Tailwind theme so
  consumers receive the brand typography without additional font setup.
- ba33986: Improve component behavior coverage, accessibility validation, and consumer
  integration verification. Document the Tailwind reset and React Server Component
  contracts.

All notable changes to this package are documented in this file.

Release notes are generated from Changesets. Add a changeset for every
user-facing addition, change, deprecation, or fix.

## Unreleased
