# Changelog

## 0.7.0

### Minor Changes

- Add automatic system light and dark mode to the standard theme, with
  `data-theme` overrides.

## 0.6.1

### Patch Changes

- Add a `referrerPolicy` prop to `Avatar`, forwarded to its image, so consumers
  can set `"no-referrer"` for external photo hosts.

## 0.6.0

### Minor Changes

- 5c4858a: Add an Avatar primitive with image and initials fallbacks.
- 92f5a78: Add DropdownMenu selection and submenu primitives: DropdownMenuGroup,
  DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuCheckboxItem,
  DropdownMenuSub, DropdownMenuSubTrigger, and DropdownMenuSubContent. Radio and
  checkbox items expose `aria-checked` and share a check indicator in a reserved
  left column. DropdownMenuItem, DropdownMenuLabel, and DropdownMenuSubTrigger
  accept `inset` to align with selection items.
- 53a69e3: Add an accessible FilterChip with button- and link-based removal.
- 05c7a93: Add an accessible SearchInput with optional debouncing, a keyboard shortcut, and clear controls.
- fe5f4d0: Add a searchable `Combobox` and composable `Command` menu primitives with filtering, keyboard navigation, grouping, and empty states.
- 2e9b5b0: Add a responsive FilterBar layout for filter controls and active filter chips.

### Patch Changes

- Add a `--control-height` token (default `2.625rem`) shared by Button, Input,
  Select, SearchInput, and ToggleGroup so single-line controls align in a row.

## 0.5.0

### Minor Changes

- a04d1de: Add a server-compatible PageHeader with a required title, optional eyebrow and description, and responsive action children.

  Update typography with a new `.text-hero` style and overridable hero size and line-height tokens, plus `.text-eyebrow` styling.

  Breaking: `.text-display` and `.text-headline` now use `--font-body` rather than `--font-headline`. Consumers that need the previous headline font must set the font family explicitly.

- af21dd3: Add an optional app switcher to Header and export AppSwitcher for standalone use.
  The nine-dot trigger opens an accessible grid of supplied app icons and names,
  with links opening in new tabs.
- 6efc986: Add server-compatible native table primitives: Table, TableHeader, TableBody,
  TableFooter, TableRow, TableHead, TableCell, and TableCaption. Include token-based
  styling and an optional TableContainer with a named, keyboard-focusable horizontal
  scroll region.

  Add component documentation, Storybook examples for default, overflowing, and
  empty tables, and accessibility and packed Next.js integration coverage. No new
  dependencies or built-in sorting, filtering, or pagination are introduced.

- c3c7f0a: Add the opt-in `@jungvonmatt/ui/whitelabel.css` theme with blue accents, neutral surfaces,
  system fonts, and sentence-case headlines. Share component CSS and Tailwind
  scanning between both themes while preserving the existing JvM entry point.
  The whitelabel stylesheet does not declare or reference Carloschi fonts.

  Add an `accent-foreground` token for readable text and control indicators on
  accent surfaces, preserving ink-on-green in the standard JvM theme.

  Add an optional `Header.brand` slot for custom logos, or `null` for a
  product-only header. Custom branding defaults the accessible home-link label
  to the product name; existing JvM branding remains unchanged when omitted.

- aac11e4: Add Radix-backed RadioGroup and RadioGroupItem primitives with controlled and
  uncontrolled state, keyboard navigation, native form integration, and token-based
  styling. Include public prop types, documentation, and Storybook examples.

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
