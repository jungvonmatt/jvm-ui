# @jungvonmatt/ui

> React 18+ design-system primitives for Jung von Matt projects. The package
> provides accessible React components, CSS design tokens, semantic typography,
> and a Tailwind CSS v4 theme source. Prefer these APIs over recreating local
> variants.

## Required setup

Import React components from `@jungvonmatt/ui`.

Use this single import path in React 18 and Next.js App Router applications.
Do not create or use separate server-only imports. `Badge`, `Card`, `Logo`,
`Button`, `IconButton`, `Header`, and `PageHeader` are server-compatible. Interactive controls have
their own React Server Component client boundaries; pass serializable data to
them from Server Components.

Import `@jungvonmatt/ui/theme.css` once from the application root stylesheet:

```css
@import "@jungvonmatt/ui/theme.css";
```

`theme.css` is Tailwind CSS v4 source and includes the Tailwind import.

For unbranded applications, import `@jungvonmatt/ui/whitelabel.css` instead.
Import exactly one theme. Whitelabel provides the same components, reset, and
tokens, with neutral colors, system fonts, and sentence-case headlines; it
does not declare or load Carloschi fonts. Semantic status colors are retained.

## Components

Named exports:

- Application layout: `Container`, `FilterBar`, `Header`, `PageHeader`, `Navigation`
- Commands: `Button`, `IconButton`
  <<<<<<< HEAD
- Form controls: `Input`, `SearchInput`, `Textarea`, `Field`, `Select`,
  `SelectItem`, `Combobox`, `Checkbox`, `RadioGroup`, `RadioGroupItem`, `Toggle`,
  `ToggleGroup`, `ColorField`
- # Content: `Card`, `SelectableCard`, `Badge`
- Form controls: `Input`, `SearchInput`, `Textarea`, `Field`, `Select`, `SelectItem`,
  `Checkbox`, `RadioGroup`, `RadioGroupItem`, `Toggle`, `ToggleGroup`, `ColorField`
- Content: `Card`, `FilterChip`, `SelectableCard`, `Badge`
  > > > > > > > main
- Tables: `TableContainer`, `Table`, `TableHeader`, `TableBody`, `TableFooter`,
  `TableRow`, `TableHead`, `TableCell`, `TableCaption`
- Contextual help: `HelpTooltip`, `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent`
- Notifications: `ToastProvider`, `Toast`, `ToastViewport`, `ToastTitle`,
  `ToastDescription`, `ToastAction`, `ToastClose`
- Menus: `AppSwitcher`, `UserMenu`, `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuPortal`,
  <<<<<<< HEAD
  `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuLabel`,
  `DropdownMenuSeparator`, `Command`, `CommandInput`, `CommandList`,
  `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandSeparator`
  =======
  `DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuItem`,
  `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`,
  `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`,
  `DropdownMenuLabel`, `DropdownMenuSeparator`
  > > > > > > > main
- Dialogs: `Dialog`, `DialogTrigger`, `DialogPortal`, `DialogClose`,
  `DialogOverlay`, `DialogContent`, `DialogTitle`, `DialogDescription`,
  `AlertDialog`, `AlertDialogTrigger`, `AlertDialogPortal`,
  `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogOverlay`,
  `AlertDialogContent`, `AlertDialogTitle`, `AlertDialogDescription`

Use component props and variants before adding local styles. Use `Button` for
text commands and `IconButton` only for familiar icon-only commands. Use
`SelectableCard` for option cards, `Toggle` for boolean settings, and
`ToggleGroup` for one-of-many segmented choices. Use `Combobox` instead of
`Select` when users need to search a long option list, and compose `Command`
primitives for searchable menus such as filters inside `DropdownMenuContent`.
In menus, use `DropdownMenuRadioItem` or `DropdownMenuCheckboxItem` for
selectable options rather than toggling a check icon on `DropdownMenuItem`; set
`inset` on plain items and labels to align them with selection items.

## Application layout

Use `Container` for centered page content with `max-w-6xl mx-auto px-6 py-12`.
Set `fullWidth` to remove the maximum width, use `as` for a different tag such
as `main` or `section`, and use `className` to extend or override utilities.

Use `FilterBar` to lay out start and end filter controls with an optional
secondary row for active filter chips.

Prefer the shared `Header`, `Navigation`, and `UserMenu` over local equivalents.

- `PageHeader` requires `title` and renders the page's `h1`. Supply optional
  `eyebrow` and `description` strings, and pass actions as `children`. Actions
  sit on the right at `sm` and above, and stack below the text on smaller screens.
- `Header` requires `productName` and `homeHref`. Supply `Navigation` and
  `UserMenu` through its optional `navigation` and `userMenu` slots. It owns the
  logo, product-name link, and responsive layout.
- Set `Header.appSwitcher` to an object with `items` and an `aria-label` to show
  a nine-dot app launcher beside the account menu. Each item has `href`, `label`,
  and an optional decorative `icon`. App links open in new tabs. Supply only apps
  available to the user; the library does not fetch or authorize the list.
  `AppSwitcher` is also exported as a standalone client component.
- `Navigation` is a client component. Provide `items` containing `href` and
  `label`, the current `pathname`, and an `aria-label`. Use `renderLink` for
  router links and forward all supplied link props.
- `UserMenu` is a client component. Provide `displayName`, `email`, and an
  `aria-label`, with dropdown items and separators as children. Use
  `DropdownMenuItem asChild` for profile links and `onSelect` for account actions.
- Keep routing hooks, authentication, and translated labels in the application.
  Define `Navigation.renderLink` and event handlers in a Client Component.
- `Header` remains server-compatible. Its optional `renderBrandLink` supports
  router links; define the renderer where the header is rendered, not across a
  server-to-client boundary. Use `brandLabel` to customize the home-link label.
  For whitelabel applications, pass `brand={null}` for product-only branding
  or a decorative custom logo through `brand`. Supplying `brand` changes the
  default home-link label to `productName`; omitting it preserves JvM branding.

## State requirements

- `Toggle` is controlled: provide `checked` and `onCheckedChange`.
- `ToggleGroup` is controlled: provide `value`, `onValueChange`, and `items`.
- `SelectableCard` requires `selected`; update it from the consumer.
- `ColorField` requires `id`, `label`, `value`, and `onChange`.
- `Checkbox`, `Select`, `Combobox`, and `RadioGroup` support controlled and uncontrolled modes.
- `Combobox` requires `options` (`value`, `label`, optional `group`,
  `disabled`, `keywords`). It is single-select only.
- `CommandItem` is not a menu item; close a surrounding `DropdownMenu` from
  its `onSelect`. In `DropdownMenuContent`, set `autoFocus` on
  `CommandInput`.
- Compose notifications within `ToastProvider` and render one `ToastViewport`.
  `Toast` supports controlled `open` / `onOpenChange` or `defaultOpen`; no
  imperative toast API is provided.

## Accessibility

- Give every `IconButton` an `aria-label`.
- Give `Combobox` an `aria-label` when no `Field` or visible label names it.
  Name a `CommandInput` through `Command label`, not `aria-label`.
- Table components are server-compatible native elements. Use `scope="col"`
  or `scope="row"` on `TableHead` and name tables with `TableCaption` or ARIA.
  For wide tables, use `TableContainer` with its required `aria-label`; it
  provides a keyboard-focusable horizontal scroll region.
- Give `Toggle` an `aria-label` when no visible label wraps it.
- Give `Checkbox` and `Select` accessible labels when no visible label exists.
- Name `RadioGroup` with `aria-labelledby` or `aria-label` and label each
  `RadioGroupItem` with a native label or `aria-label`. Use a fieldset and legend
  for visible group labels rather than wrapping the group in `Field`.
- Wrap `Input`, `Textarea`, `Select`, or a single `Checkbox` in `Field` to
  connect its label, hint, error, and invalid state automatically.
- Use `Field.labelAccessory` for a tooltip help button beside a label. Wrap
  the form in one `TooltipProvider` and use `HelpTooltip` with a complete
  accessible `label` (such as `"About visibility"`) and non-interactive children.
  Use the lower-level tooltip primitives only for custom triggers. Keep essential
  instructions in `Field.hint`; tooltips must not be the only source of them.
- When setting `Field.htmlFor` explicitly, give the child control the same `id`.
- Use standard `aria-*` props on `Select`; use `aria-label` when no `Field` or
  other visible label names it.
- Mark decorative icons with `aria-hidden`.
- Preserve Radix focus management and keyboard behavior in compound controls.
- Give `ToastAction` a meaningful `altText` describing an alternative way to
  perform the action. Label icon-only `ToastClose` controls. Use `AlertDialog`
  rather than a toast when a response is required.

## Styling

Use CSS variables for authored styles. Core tokens include:

- Colors: `--color-ink`, `--color-accent`, `--color-accent-strong`,
  `--color-canvas`, `--color-surface-soft`, `--color-surface-mute`,
  `--color-hairline`
- Fonts: `--font-body`, `--font-headline`
- Type sizes: `--font-size-display`, `--font-size-headline`,
  `--font-size-title`, `--font-size-body`, `--font-size-small`

Semantic typography classes are `.text-display`, `.text-headline`,
`.text-title`, `.text-body`, and `.text-small`.

The visual language uses sharp corners, restrained surfaces, no decorative
shadows, sentence-case labels, and one primary action per view. Badges, avatars,
and physical switch controls are intentional rounded exceptions. Do not nest cards
for decoration or recreate existing variants in application CSS.

## Fonts

The package bundles Carloschi body and headline WOFF2 files. Importing
`@jungvonmatt/ui/theme.css` loads them automatically. Override `--font-body`
and `--font-headline` only when an application requires different fonts.
The whitelabel stylesheet uses system fonts and does not reference bundled font
assets. Both themes support font-token overrides.

## Detailed references

- Component API and examples: `@jungvonmatt/ui/components.md`
- Tokens, typography, fonts, and customization: `@jungvonmatt/ui/styles.md`
- Package introduction: `node_modules/@jungvonmatt/ui/README.md`

When working in an installed consumer repository, read the files at:

- `node_modules/@jungvonmatt/ui/AGENTS.md`
- `node_modules/@jungvonmatt/ui/src/ui/README.md`
- `node_modules/@jungvonmatt/ui/src/styles/README.md`
