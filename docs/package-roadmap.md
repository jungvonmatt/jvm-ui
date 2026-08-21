# Package assessment and roadmap

Working assessment of `@jungvonmatt/ui`, captured on 2026-08-19.

Use this document as a living backlog. Check an item only after its acceptance
criteria are met, and add links to the implementing pull request where useful.

## Current package

`@jungvonmatt/ui` is a compact set of branded React primitives for Jung von
Matt projects. It is currently closer to a starter design-system package than a
complete application UI system.

It provides:

- 14 components covering commands, basic forms, cards, selection controls,
  badges, and dropdown menus.
- Radix-backed behavior for `Select`, `Checkbox`, `ToggleGroup`, and
  `DropdownMenu`.
- Forwarded refs, native attributes, TypeScript declarations, and controlled or
  uncontrolled state where supported.
- JvM color tokens, semantic typography utilities, sharp surfaces, focus
  states, and optional Carloschi integration.
- Precompiled CSS for regular consumers and raw Tailwind CSS v4 source for
  applications that process Tailwind themselves.
- ESM and CommonJS bundles, source maps, declarations, and a small npm artifact.
- Human-readable documentation plus `llms.txt` for coding agents.

### Exported components

- Commands: `Button`, `IconButton`
- Forms: `Input`, `Textarea`, `Field`, `Select`, `SelectItem`, `ColorField`,
  `Checkbox`, `Toggle`, `ToggleGroup`
- Content: `Card`, `SelectableCard`, `Badge`
- Menus: `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuPortal`,
  `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuLabel`,
  `DropdownMenuSeparator`

### Verified package health

At the time of this assessment:

- [x] Unit tests pass: 3 test files and 6 tests.
- [x] ESM and CommonJS builds succeed.
- [x] TypeScript declarations build successfully.
- [x] Tailwind CSS compilation succeeds.
- [x] `publint` and package type validation pass.
- [x] The npm dry-run contains the expected JavaScript, types, CSS, docs, and
      package metadata.

Passing these checks confirms that the package mechanics are sound. It does not
yet provide enough behavioral coverage for a stable shared component library.

## Priority definitions

- **P0**: Fix before treating the package as stable production infrastructure.
- **P1**: High-value work that unlocks common product workflows.
- **P2**: Useful expansion after the core contracts are reliable.

## P0: Foundation and correctness

### Accessible field composition

`Field` now uses shared context to associate its label, hint, error, and invalid
state with `Input`, `Textarea`, and `Select`. Explicit IDs and ARIA attributes
remain available for custom composition and take precedence where applicable.

- [x] Decide whether fields use explicit props or a shared field context.
- [x] Allow `Select` to receive an `id` and relevant trigger ARIA attributes.
- [x] Connect labels to all supported form controls.
- [x] Give hint and error messages stable IDs.
- [x] Connect supporting text with `aria-describedby`.
- [x] Apply `aria-invalid` when a field has an error.
- [x] Update the component docs with valid examples.
- [x] Add tests for label, hint, error, and control associations.

Acceptance criteria:

- A screen reader announces the field label, supporting text, and error for
  native and Radix-based controls.
- The documented `Field` plus `Select` example has a real label association.
- Consumers can extend ARIA attributes without replacing component internals.

### Semantic state tokens

Error red and some switch or neutral colors are currently hardcoded. The token
system has no semantic status vocabulary.

- [ ] Add foreground and surface tokens for `error`, `warning`, `success`, and
      `info` states.
- [ ] Add semantic disabled, focus, border, and muted-foreground tokens.
- [ ] Replace hardcoded error styling in `Field`.
- [ ] Replace other hardcoded component colors where a semantic token applies.
- [ ] Document token intent and contrast requirements.
- [ ] Add Storybook examples for every semantic state.

Acceptance criteria:

- Components do not hardcode product-state colors.
- Status colors meet the agreed contrast requirements.
- Consumers can theme statuses by overriding documented variables.

### Behavioral and accessibility tests

Only `ColorField`, `Field`, and `Select` currently have automated tests. The
interaction-heavy controls need coverage before their APIs are considered
stable.

- [ ] Test `Button` and `IconButton` type, disabled state, variants, and labels.
- [ ] Test `Input` and `Textarea` ref and native attribute forwarding.
- [ ] Test `Checkbox` controlled, uncontrolled, disabled, and indeterminate
      behavior where supported.
- [ ] Test `Toggle` state changes, keyboard activation, and disabled behavior.
- [ ] Test `ToggleGroup` selection, keyboard behavior, and the always-selected
      rule.
- [ ] Test `DropdownMenu` keyboard navigation, disabled items, selection, focus
      restoration, and Escape behavior.
- [ ] Test `SelectableCard` selection semantics and disabled state.
- [ ] Test `Badge` and `Card` variants and ref forwarding.
- [ ] Add automated accessibility checks to Storybook or Vitest.
- [ ] Define a pragmatic coverage threshold for shared behavior.

Acceptance criteria:

- Every exported component has focused tests for its public behavior.
- Keyboard interaction is tested for every non-native interactive primitive.
- Accessibility violations fail CI for representative stories or tests.

### Package metadata

The repository, homepage, and issue URLs in `package.json` currently reference
`jungvonmatt/jvmt-ui`; the repository is `jungvonmatt/jvm-ui`.

- [ ] Correct the repository URL.
- [ ] Correct the homepage URL.
- [ ] Correct the issue tracker URL.
- [ ] Verify the links in the packed `package.json`.

Acceptance criteria:

- npm links resolve to the current repository, README, and issue tracker.

### CSS isolation and entry points

The precompiled `styles.css` contains Tailwind Preflight. Importing it therefore
changes global margins, padding, borders, and box sizing in the host app.

- [ ] Decide whether the global reset is part of the supported package contract.
- [ ] Document its effects if it remains included.
- [ ] Evaluate separate `reset.css`, `tokens.css`, and `components.css` exports.
- [ ] Add a consumer fixture that detects unexpected global style changes.
- [ ] Verify the raw Tailwind and precompiled CSS paths produce equivalent
      component rendering.

Acceptance criteria:

- Consumers can tell from the setup documentation whether global styles will
  change.
- Applications that already own a reset have a supported integration path.

### React Server Component boundaries

The build currently adds `"use client"` to the complete bundle, making static
components such as `Badge` and `Card` client components in RSC applications.

- [ ] Decide which components genuinely require a client boundary.
- [ ] Evaluate preserve-modules output or separate interactive and static entry
      points.
- [ ] Keep client directives on interactive modules only, where practical.
- [ ] Add a minimal Next.js consumer fixture or equivalent package test.
- [ ] Document the supported React and Next.js usage model.

Acceptance criteria:

- Static primitives can render without unnecessarily expanding a client
  boundary.
- Interactive primitives continue to work in React 18 and supported RSC apps.

## P1: High-value components

Prioritize components that unlock complete workflows rather than maximizing
the component count.

### Dialog and AlertDialog

- [ ] Add `Dialog` for focused workflows and forms.
- [ ] Add `AlertDialog` for destructive or consequential confirmation.
- [ ] Cover focus trapping, initial focus, Escape, outside interaction, and
      focus restoration.
- [ ] Document responsive behavior and long-content scrolling.

### Tooltip

- [ ] Add a tooltip primitive for unfamiliar icon-only controls.
- [ ] Support keyboard focus and pointer interaction.
- [ ] Document that tooltips supplement, rather than replace, accessible names.

### RadioGroup

- [ ] Add native or Radix-backed single-choice controls.
- [ ] Integrate labels, descriptions, errors, disabled items, and field state.
- [ ] Document when to use `RadioGroup`, `Select`, `ToggleGroup`, or
      `SelectableCard`.

### Combobox and autocomplete

- [ ] Support searchable options and keyboard navigation.
- [ ] Define loading, empty, disabled, and no-result states.
- [ ] Decide whether multi-select and free-form creation belong in the first
      version or a later extension.
- [ ] Test large and asynchronously loaded option sets.

### Feedback and asynchronous states

- [ ] Add `Alert` using semantic status tokens.
- [ ] Add a toast or notification system with an accessible announcement model.
- [ ] Add `Spinner` for indeterminate loading.
- [ ] Add `Progress` for measurable operations.
- [ ] Add `Skeleton` with reduced-motion support.

### Composition and navigation

- [ ] Add `Popover` as a base for filters, pickers, and compact editors.
- [ ] Add `Tabs` with keyboard navigation and responsive overflow behavior.
- [ ] Add `Accordion` or collapsible sections where product requirements justify
      them.

## P2: Product expansion

Add these when supported by concrete consuming-product requirements:

- [ ] `Avatar`
- [ ] `Separator`
- [ ] `Breadcrumb`
- [ ] `Pagination`
- [ ] Empty-state patterns
- [ ] Step or wizard navigation
- [ ] Date and time controls
- [ ] File upload
- [ ] Search input

### Data table decision

A table primitive should not be added as a styled HTML wrapper alone. First
identify required behavior across consuming products.

- [ ] Gather requirements for sorting, selection, filtering, pagination,
      responsive layouts, sticky regions, and virtualization.
- [ ] Decide whether the package owns table behavior or only visual primitives.
- [ ] Evaluate an established table engine rather than implementing complex
      state management locally.
- [ ] Define keyboard and screen-reader behavior before implementation.

## Existing component improvements

- [ ] Add indeterminate-state support to `Checkbox` if the chosen primitive and
      API do not expose it cleanly enough today.
- [ ] Consider uncontrolled state for `Toggle` for simple settings.
- [ ] Add grouped options, labels, and separators to `Select`.
- [ ] Export dropdown checkbox items, radio items, groups, and submenus when
      required by real menus.
- [ ] Add loading state and icon placement conventions to `Button`.
- [ ] Define size variants consistently across buttons and form controls.
- [ ] Define truncation and wrapping behavior for long labels.
- [ ] Ensure decorative icons are hidden consistently, including the selected
      check in `SelectableCard`.
- [ ] Define validation behavior for partial or invalid values in `ColorField`.
- [ ] Review controlled and uncontrolled APIs for consistency.

## Theme and design-system improvements

- [ ] Support theme scoping below `:root` so multiple branded surfaces can
      coexist.
- [ ] Add spacing and control-size tokens where they remove repeated constants.
- [ ] Add motion duration and easing tokens.
- [ ] Respect `prefers-reduced-motion` in animated controls and feedback.
- [ ] Define density options if operational products require compact layouts.
- [ ] Add dark or high-contrast themes only when product requirements support
      and test them.
- [ ] Document which tokens are public and covered by compatibility guarantees.
- [ ] Add automated contrast checks for component states.

## Documentation

- [ ] Add complete prop tables for every exported component.
- [ ] Include default, disabled, error, loading, overflow, and long-content
      examples where relevant.
- [ ] Add a guide for choosing between similar selection components.
- [ ] Add React Hook Form integration guidance; add other form-library examples
      only when consumers need them.
- [ ] Add an accessibility section for each interactive component.
- [ ] Publish Storybook at a stable URL.
- [ ] Add a browser and framework support policy.
- [ ] Keep `README.md`, component docs, style docs, Storybook, and `llms.txt` in
      sync as APIs change.

## Release readiness

- [ ] Add a changelog.
- [ ] Adopt a release-note and versioning workflow such as Changesets.
- [ ] Define the stability policy for versions below `1.0.0`.
- [ ] Define the deprecation and migration policy for stable releases.
- [ ] Add package validation to CI, including `publint` and package type checks.
- [ ] Test the packed artifact in at least one clean consumer fixture.
- [ ] Define supported Node.js, React, TypeScript, browser, and framework
      versions.
- [ ] Create release notes for the first stable package release.

## Recommended sequence

1. Fix package metadata and the `Field`/`Select` accessibility contract.
2. Add semantic state tokens and update validation styling.
3. Cover all existing behavior with interaction and accessibility tests.
4. Decide the CSS reset and React Server Component packaging contracts.
5. Complete API documentation and establish release automation.
6. Add `Dialog`, `Tooltip`, and `RadioGroup`.
7. Add combobox, feedback, loading, and composition primitives based on active
   product needs.
8. Reassess navigation, data display, and advanced input needs with consuming
   teams before expanding further.

## Stable-release definition

The package is ready to be considered stable when:

- [ ] Core form composition is accessible without undocumented consumer work.
- [ ] Every existing interactive component has keyboard and state tests.
- [ ] Semantic status states are tokenized and documented.
- [ ] CSS reset behavior is explicit and has a non-conflicting integration path.
- [ ] The RSC/client boundary strategy is deliberate and tested.
- [ ] npm metadata and documentation point to maintained resources.
- [ ] A clean consumer can install, typecheck, build, and render the packed
      artifact.
- [ ] Versioning, changelog, migration, and support policies are documented.
