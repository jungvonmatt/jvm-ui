# UI components

React primitives exported by `@jungvonmatt/ui`. Components use the tokens and
classes from the package Tailwind theme. Import it from the application's
Tailwind stylesheet:

```css
@import "@jungvonmatt/ui/theme.css";
```

Use `@jungvonmatt/ui/whitelabel.css` instead for neutral colors and system
fonts. Import only one theme; the React API is identical.

All components accept `className` where the underlying API supports it. Native
HTML props are forwarded unless noted otherwise.

## React Server Components

Import every component from `@jungvonmatt/ui`, including in Next.js App Router
applications; no component subpath imports are required. `Badge`, `Card`,
`Container`, `FilterBar`, `Logo`, `Button`, `IconButton`, `Header`, `PageHeader`,
and the native table components are server-compatible. `Avatar` and interactive
controls have their own client boundaries, so pass only serializable props to
them from Server Components.

## Application layout

### Container

A server-compatible content wrapper. Defaults to a `div` with
`max-w-6xl mx-auto px-6 py-12`. `fullWidth` removes only the maximum width,
keeping the padding and automatic margins.

```tsx
import { Container } from "@jungvonmatt/ui";

<Container as="main" className="py-8">Page content</Container>
<Container as="section" fullWidth>Full-width content</Container>
```

| Prop            | Type                              | Default |
| --------------- | --------------------------------- | ------- |
| `as`            | `ElementType`                     | `"div"` |
| `fullWidth`     | `boolean`                         | `false` |
| `className`     | `string`                          | -       |
| remaining props | Native props for the selected tag | -       |

Additional classes are merged with the defaults; conflicting utilities override
them. Native props and the forwarded ref target the selected element.

### FilterBar

A server-compatible layout for filter controls, secondary actions, and active
filter chips. Use `start` and `end` for the main row; `end` aligns to the far
edge. Supply `filters` to render a wrapping secondary row beneath a divider.

```tsx
import { useState } from "react";
import { Button, FilterBar, FilterChip, SearchInput } from "@jungvonmatt/ui";

function OffersToolbar() {
  const [query, setQuery] = useState("");

  return (
    <FilterBar
      start={
        <SearchInput
          aria-label="Search offers"
          placeholder="Search offers"
          value={query}
          onValueChange={setQuery}
        />
      }
      end={<Button variant="secondary">Sort</Button>}
      filters={
        <FilterChip
          label="Client"
          value="Example GmbH"
          onRemove={() => removeClientFilter()}
        />
      }
    />
  );
}
```

| Prop            | Type                                   | Default |
| --------------- | -------------------------------------- | ------- |
| `start`         | `ReactNode`                            | -       |
| `end`           | `ReactNode`                            | -       |
| `filters`       | `ReactNode`                            | -       |
| `className`     | `string`                               | -       |
| remaining props | Native `div` props except `children`   | -       |

`filters` is omitted when not supplied. Native props and the forwarded ref
target the root `div`.

### Header

A server-compatible application header with the JvM logo, product-name home
link, an optional app switcher, and slots for navigation and an account menu. It uses a canvas surface
with a hairline bottom border and a minimum 64px main row. Below `sm`,
navigation moves to a full-width row beneath the branding and account menu.

```tsx
import {
  DropdownMenuItem,
  Header,
  Navigation,
  UserMenu,
} from "@jungvonmatt/ui";

<Header
  productName="Offers"
  homeHref="/dashboard"
  navigation={
    <Navigation
      aria-label="Main navigation"
      pathname="/dashboard"
      items={[
        { href: "/dashboard", label: "Dashboard" },
        { href: "/ui", label: "UI" },
      ]}
    />
  }
  userMenu={
    <UserMenu
      displayName="Alex Morgan"
      email="alex@example.com"
      aria-label="Account menu"
    >
      <DropdownMenuItem asChild className="min-h-11">
        <a href="/profile">Profile</a>
      </DropdownMenuItem>
    </UserMenu>
  }
/>;
```

| Prop              | Type                                         | Required |
| ----------------- | -------------------------------------------- | -------- |
| `productName`     | `string`                                     | yes      |
| `homeHref`        | `string`                                     | yes      |
| `brandLabel`      | `string`                                     | no       |
| `brand`           | `ReactNode` (use `null` to omit the logo)    | no       |
| `navigation`      | `ReactNode`                                  | no       |
| `appSwitcher`     | `AppSwitcherProps`                           | no       |
| `userMenu`        | `ReactNode`                                  | no       |
| `renderBrandLink` | `(props: HeaderBrandLinkProps) => ReactNode` | no       |
| remaining props   | Native `header` props, except `children`     | no       |

The brand link defaults to a native anchor named `Jung von Matt — {productName}`.
Omitting `brand` keeps the JvM logo. Supply your own decorative logo with
`brand`, or use `brand={null}` to omit both the logo and divider. When `brand`
is supplied, the default accessible name is just `productName`.
Set `brandLabel` to customize or translate its accessible name. The default logo and
divider are decorative. `className`, native header props, and the forwarded ref
target the outer `header`. Omitted slots do not render empty wrappers.

Set `appSwitcher` to show a nine-dot app launcher immediately before the account
menu (or on its own when there is no account menu):

```tsx
<Header
  productName="Offers"
  homeHref="/"
  appSwitcher={{
    "aria-label": "Switch apps",
    items: [
      { href: "https://offers.example.com", label: "Offers" },
      { href: "https://assets.example.com", label: "Assets" },
      {
        href: "https://people.example.com",
        label: "People",
        icon: <img src="/people.svg" alt="" />,
      },
    ],
  }}
/>
```

The app list is supplied by the consuming application; fetching, permissions,
and filtering remain in the application. An empty list hides the switcher.
See `AppSwitcher` below for item details and keyboard behavior.

CSS theme selection does not automatically change the header's content.
For example, pair the whitelabel stylesheet with a product-only header:

```tsx
<Header productName="Workspace" homeHref="/" brand={null} />
```

Or provide your own brand mark:

```tsx
<Header
  productName="Workspace"
  homeHref="/"
  brand={<img src="/acme-logo.svg" alt="" className="h-5 w-auto" />}
  brandLabel="Acme Workspace home"
/>
```

For Next.js links, supply `renderBrandLink={(props) => <Link {...props} />}`.
Forward all supplied props to preserve the branding, link label, and styles.
Because `Header` has no client boundary, a Server Component may define this
renderer locally and pass client navigation/account components into its slots.
Do not pass a renderer function from a Server Component into a Client Component;
define it on the side where the header is rendered.

Use it at application level for a banner landmark. Within an `article` or
`section`, it follows native HTML header semantics instead.
This composed API replaces the initial unstyled, children-only scaffold.

### PageHeader

A server-compatible page heading with optional supporting text and action
children. It renders an `h1`; use one per page inside your main content.
Actions align to the bottom right at `sm` and above, and stack beneath the
text on smaller screens. The component adds no surface, border, or outer padding.

```tsx
import { Button, PageHeader } from "@jungvonmatt/ui";
import { Plus } from "lucide-react";

<PageHeader
  eyebrow="Dashboard"
  title="Your Clippers"
  description="Hi Alastair - 14 Clippers visible."
>
  <Button>
    <Plus aria-hidden className="size-4" />
    New
  </Button>
</PageHeader>;
```

| Prop            | Type                  | Required |
| --------------- | --------------------- | -------- |
| `title`         | `string`              | yes      |
| `eyebrow`       | `string`              | no       |
| `description`   | `string`              | no       |
| `children`      | `ReactNode` (actions) | no       |
| remaining props | Native `header` props | no       |

`className`, native props, and the forwarded ref target the outer `header`.
The title combines `text-headline` with `font-headline`; optional content
does not render empty wrappers. Place interactive action handlers in a Client
Component when using React Server Components.

### Navigation

A client component for horizontal application navigation. Supply translated
items and the current pathname from your application. Links matching the
pathname exactly or at a nested route boundary are underlined and expose
`aria-current="page"`; other links use a muted opacity.

```tsx
import { Navigation } from "@jungvonmatt/ui";

<Navigation
  aria-label="Main navigation"
  pathname="/dashboard"
  items={[
    { href: "/dashboard", label: "Dashboard" },
    { href: "/ui", label: "UI" },
  ]}
/>;
```

| Prop            | Type                                        | Required |
| --------------- | ------------------------------------------- | -------- |
| `items`         | `readonly NavigationItem[]`                 | yes      |
| `pathname`      | `string`                                    | yes      |
| `aria-label`    | `string`                                    | yes      |
| `renderLink`    | `(props: NavigationLinkProps) => ReactNode` | no       |
| remaining props | Native `nav` props, except `children`       | no       |

Each item contains a unique `href` and a `label: ReactNode`. Use route
pathnames for `href`, without query strings or fragments. Matching is
case-sensitive: `/dashboard/settings` matches `/dashboard`, but
`/dashboard-other` does not. `/` only matches the home route.
Links have a minimum 44px height and a visible keyboard focus outline.
`className`, native props, and the forwarded ref target the `nav`.

By default, links are native anchors. For Next.js, keep routing hooks and
translations in an application Client Component and supply a link renderer:

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Navigation } from "@jungvonmatt/ui";

export function AppNavigation() {
  const pathname = usePathname();
  const t = useTranslations();

  return (
    <Navigation
      aria-label={t("navigation")}
      pathname={pathname}
      items={[
        { href: "/dashboard", label: t("dashboard") },
        { href: "/ui", label: t("ui") },
      ]}
      renderLink={(props) => <Link {...props} />}
    />
  );
}
```

Forward all renderer props to the link to preserve its label, active state,
and styling. The renderer is a function, so define it inside a Client Component
rather than passing it across a Server Component boundary.

## Buttons

### Button

A text or icon-and-text command. It defaults to `type="button"` and the
`secondary` variant.

```tsx
import { Button } from "@jungvonmatt/ui";

<Button variant="primary">Save changes</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="ghost">Open settings</Button>
<Button variant="danger">Delete</Button>
```

| Prop            | Type                                              | Default       |
| --------------- | ------------------------------------------------- | ------------- |
| `variant`       | `"primary" \| "secondary" \| "ghost" \| "danger"` | `"secondary"` |
| `loading`       | `boolean`                                         | `false`       |
| remaining props | `ButtonHTMLAttributes<HTMLButtonElement>`         | -             |

When `loading` is true, the button is disabled, exposes `aria-busy`, and shows
an accessible loading indicator while keeping its label visible. Use one
primary action per view. Labels use sentence case.

### IconButton

A square, icon-only button with the same variants as `Button`.

```tsx
import { IconButton } from "@jungvonmatt/ui";
import { Settings } from "lucide-react";

<IconButton aria-label="Open settings">
  <Settings aria-hidden />
</IconButton>;
```

`aria-label` is required because the button has no visible text.

## Form controls

### Input and Textarea

Thin wrappers around native controls. They forward their native attributes and
refs.

```tsx
import { Input, Textarea } from "@jungvonmatt/ui";

<Input id="name" placeholder="Name" />
<Textarea id="notes" rows={4} placeholder="Notes" />
```

### SearchInput

A controlled search field with a leading search icon, optional shortcut hint,
debounced callback, and clear button. It forwards native input attributes such
as `name`, so a named field can still submit through a regular GET form.

```tsx
import { SearchInput } from "@jungvonmatt/ui";

<SearchInput
  aria-label="Search offers"
  name="q"
  value={query}
  onValueChange={setQuery}
  onDebouncedChange={applyQuery}
  shortcut="/"
  clearable
  placeholder="PSP number, Project, Client"
/>;
```

`value` and `onValueChange` are required. `onValueChange` runs immediately;
`onDebouncedChange` runs after `debounceMs` (250 ms by default) when the value
changes. `Escape` clears a non-empty value. Set `clearable` to show a separate
clear button, and `clearLabel` to localize its accessible name. `shortcut`
shows a keyboard hint and focuses the field when pressed outside inputs,
textareas, selects, and editable content; modifier-key combinations are ignored.
The shortcut defaults to no key. When not wrapped in `Field`, provide either
`aria-label` or `label`; `label` renders a visually hidden native label.
`SearchInput` also works inside `Field`.

The forwarded ref targets the native search input. `id`, `name`, `disabled`,
placeholder, and other native input attributes are forwarded.

### Field

Associates a visible label and optional supporting text with a form control.
`Input`, `Textarea`, `Select`, and `Checkbox` automatically receive a stable ID, the
supporting-text IDs through `aria-describedby`, and `aria-invalid` when an
error is present. When both `hint` and `error` are provided, both are announced.

```tsx
import { Field, Input } from "@jungvonmatt/ui";

<Field label="Email" hint="Used for account notifications.">
  <Input type="email" />
</Field>;
```

| Prop             | Type        | Required |
| ---------------- | ----------- | -------- |
| `label`          | `string`    | yes      |
| `labelAccessory` | `ReactNode` | no       |
| `htmlFor`        | `string`    | no       |
| `children`       | `ReactNode` | yes      |
| `hint`           | `string`    | no       |
| `error`          | `string`    | no       |

`Field` generates its associations by default. Set `htmlFor` when a control
needs a specific ID, and pass the same value as the control's `id`. Explicit
`aria-describedby` values on a control are appended to Field's supporting-text
IDs, while an explicit `aria-invalid` value takes precedence.

Use `labelAccessory` for a tooltip help button beside the label. The accessory
is outside the `label`, so it does not become part of the control's accessible
name or interfere with clicking the label to focus the control.

### HelpTooltip

A reusable help button with a consistent info icon, compact trigger sizing,
and tooltip content. Use it in `Field.labelAccessory` rather than defining a
local help component. Wrap the form in one shared `TooltipProvider`.

`label` is the button's complete accessible name, such as `"About visibility"`;
the package does not add an English prefix. `children` is the non-interactive
tooltip content. `className` and the forwarded ref target the button.
`contentProps` forwards tooltip content options such as `side`, `align`, and
`className`. Other button props, including `disabled`, are forwarded; its type
is always `"button"` so it cannot accidentally submit a form.

```tsx
import { Field, Input, HelpTooltip, TooltipProvider } from "@jungvonmatt/ui";

<TooltipProvider delayDuration={200}>
  <Field
    label="Project name"
    labelAccessory={
      <HelpTooltip label="About project names">
        Use the name your team recognises.
      </HelpTooltip>
    }
  >
    <Input name="projectName" />
  </Field>
</TooltipProvider>;
```

Edit `HelpTooltip` in the library to change the default help-button appearance
consistently across consumers. The lower-level tooltip primitives below remain
available for custom triggers.

### Tooltip

Radix-based contextual help. Wrap a form or application in one `TooltipProvider`
to share hover delays, then compose `Tooltip`, `TooltipTrigger`, and
`TooltipContent`. The content supports rich, non-interactive React children,
renders in a portal, and includes an arrow. It uses ink/canvas tokens, sharp
corners, a 6px side offset, and viewport-constrained dimensions.

```tsx
import { Info } from "lucide-react";
import {
  Field,
  IconButton,
  Select,
  SelectItem,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@jungvonmatt/ui";

<TooltipProvider delayDuration={200}>
  <Field
    label="Visibility"
    hint="Controls who can view this project."
    labelAccessory={
      <Tooltip>
        <TooltipTrigger asChild>
          <IconButton aria-label="About visibility" className="size-7">
            <Info aria-hidden className="size-3.5" />
          </IconButton>
        </TooltipTrigger>
        <TooltipContent>
          Private projects are visible only to you. Restricted projects are
          visible to assigned team members.
        </TooltipContent>
      </Tooltip>
    }
  >
    <Select name="visibility" defaultValue="restricted">
      <SelectItem value="private">Private</SelectItem>
      <SelectItem value="restricted">Restricted</SelectItem>
      <SelectItem value="public">Public</SelectItem>
    </Select>
  </Field>
</TooltipProvider>;
```

| Component         | Props                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------- |
| `TooltipProvider` | Radix provider props, including `delayDuration`, `skipDelayDuration`, and `disableHoverableContent` |
| `Tooltip`         | Radix root props, including `open`, `defaultOpen`, and `onOpenChange`                               |
| `TooltipTrigger`  | Radix trigger props, including `asChild` and native button props                                    |
| `TooltipContent`  | Radix content props, including `side`, `align`, `sideOffset`, `className`, and forwarded ref        |

Tooltips appear on hover or keyboard focus and dismiss with Escape. Use a
focusable, accessibly named trigger; `IconButton` defaults to `type="button"`
so help does not submit a form. With `asChild`, custom triggers must forward
their props and ref. Keep the default hoverable-content behavior so users can
move the pointer onto the tooltip. Keep links, buttons, and other interactive
content out of tooltips. Put essential instructions in `Field.hint` instead of
relying on hover-only help, particularly on touch devices.

In Storybook, **Form / Example** demonstrates a complete
responsive form with text inputs, selects, rich tooltips, a textarea, a toggle,
a checkbox, native required-field validation, and a local submit confirmation.
The application remains responsible for persistence and server-side validation.

### Select and SelectItem

A Radix-based select with controlled and uncontrolled modes.

```tsx
import { Field, Select, SelectItem } from "@jungvonmatt/ui";

<Field
  label="Favorite color"
  hint="Used to personalize your workspace."
  error={colorError}
>
  <Select name="color" defaultValue="green" required>
    <SelectItem value="green">Green</SelectItem>
    <SelectItem value="ink">Ink</SelectItem>
  </Select>
</Field>;
```

`Select` accepts `value`, `defaultValue`, `onValueChange`, `placeholder`,
`disabled`, `name`, `required`, `id`, standard `aria-*` attributes, `className`,
and `contentClassName`. Its forwarded ref points to the trigger button, so
consumers can focus it after validation. Each `SelectItem` requires a `value`.
Supply `aria-label` when no visible label names the trigger. The legacy
`ariaLabel` prop remains available but is deprecated.

### Combobox

A searchable single-choice select for long option lists. Typing filters options
by label and optional `keywords`, arrow keys move the highlight, and Enter
selects. Options that share a `group` render under one section heading.

```tsx
import { Combobox, Field } from "@jungvonmatt/ui";

<Field label="Client">
  <Combobox
    name="client"
    value={client}
    onValueChange={setClient}
    options={[
      { value: "acme", label: "Acme GmbH", group: "Recent" },
      { value: "globex", label: "Globex", group: "All clients" },
      { value: "initech", label: "Initech", group: "All clients", disabled: true },
    ]}
    placeholder="Choose client"
    searchPlaceholder="Search clients"
    emptyMessage="No clients found."
  />
</Field>;
```

`Combobox` accepts `options`, `value`, `defaultValue`, `onValueChange`,
`placeholder`, `searchPlaceholder`, `searchLabel`, `emptyMessage`, `disabled`,
`name`, `id`, standard `aria-*` attributes, `className`, and `contentClassName`.
Each option has `value` and `label`, with optional `group`, `disabled`, and
`keywords`. Search matches labels and keywords, not option values. The
forwarded ref points to the trigger button. Supply `aria-label` when no visible
label names the trigger. `searchLabel` names the popover and its search input
and defaults to `searchPlaceholder`, then `"Search"`. A named `Combobox` submits
its value through a hidden input; native `required` validation is not provided.
Selecting the current option keeps it selected. Multi-select and free-form
creation are not supported.

### Command

Styled building blocks, backed by [cmdk](https://cmdk.paco.me), for
searchable menus that `Combobox` does not cover, such as a filter menu inside
`DropdownMenuContent`. `Command` filters and sorts its items as the user types
into `CommandInput`.

```tsx
import {
  Button,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@jungvonmatt/ui";

<DropdownMenu open={open} onOpenChange={setOpen}>
  <DropdownMenuTrigger asChild>
    <Button>Filter</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent className="py-0">
    <Command label="Filter by client">
      <CommandInput placeholder="Client…" autoFocus />
      <CommandList>
        <CommandEmpty>No clients found.</CommandEmpty>
        <CommandGroup heading="Clients">
          {clients.map((client) => (
            <CommandItem
              key={client.id}
              value={client.name}
              onSelect={() => {
                applyClient(client.id);
                setOpen(false);
              }}
            >
              {client.name}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  </DropdownMenuContent>
</DropdownMenu>;
```

Exports are `Command`, `CommandInput`, `CommandList`, `CommandEmpty`,
`CommandGroup`, `CommandItem`, and `CommandSeparator`. Name the search input
with `Command label`; `cmdk` replaces an `aria-label` set on `CommandInput`.
`CommandItem` filters by its `value` (its text content by default) and
`keywords`, and calls `onSelect(value)` on click or Enter. Command items are not
menu items, so close a surrounding `DropdownMenu` from `onSelect`. Inside
`DropdownMenuContent`, set `autoFocus` on `CommandInput` so typing reaches the
search field when the menu opens. For
server-side search, set `shouldFilter={false}` on `Command` and render the
results yourself. `Command` exposes the remaining `cmdk` props, including
`filter`, `loop`, `value`, and `onValueChange`.

### RadioGroup and RadioGroupItem

A Radix-based single-choice radio group with controlled and uncontrolled state.
Compose items with native labels; the circular control and dot intentionally
preserve the familiar radio-button shape.

```tsx
import { RadioGroup, RadioGroupItem } from "@jungvonmatt/ui";

<fieldset>
  <legend id="visibility-label">Visibility</legend>
  <p id="visibility-hint">Choose who can view this project.</p>
  <RadioGroup
    name="visibility"
    defaultValue="private"
    required
    aria-labelledby="visibility-label"
    aria-describedby="visibility-hint"
  >
    <label className="flex items-center gap-2">
      <RadioGroupItem value="private" />
      Private
    </label>
    <label className="flex items-center gap-2">
      <RadioGroupItem value="public" />
      Public
    </label>
  </RadioGroup>
</fieldset>;
```

`RadioGroup` accepts Radix root props, including `value` / `onValueChange`,
`defaultValue`, `name`, `required`, `disabled`, `orientation`, `dir`, `loop`,
standard `aria-*` attributes, and `className`. Its forwarded ref targets the
group's `div`. It defaults to a vertical grid; for a horizontal layout, set
`orientation="horizontal"` and `className="flex gap-4"`.

`RadioGroupItem` requires a unique `value` and accepts Radix item props, including
`id`, `disabled`, `required`, standard `aria-*` attributes, and
`className`; its indicator is supplied internally instead of accepting children.
Its forwarded ref targets the radio button. Use a wrapping label, a label with
matching `htmlFor` / `id`, or `aria-label` for each item.

Use `value` and `onValueChange` for controlled state or `defaultValue` for
uncontrolled state. Radix preserves arrow-key navigation, roving tab focus,
Space selection, and native form inputs. Only the selected, enabled item is
submitted under the group's `name`. Disable the group or individual items as
needed.

Name the group with `aria-labelledby` or `aria-label`. Use a fieldset and legend
for a visible group label rather than `Field`, which labels a single control.
Connect hint and error text using `aria-describedby`, and set `aria-invalid`
on the group when validation fails.

### Checkbox

A Radix checkbox supporting controlled or uncontrolled state.

```tsx
import { Checkbox } from "@jungvonmatt/ui";

<label>
  <Checkbox
    name="terms"
    value="accepted"
    required
    checked={accepted}
    onCheckedChange={setAccepted}
  />
  I agree to the terms
</label>;
```

Use `checked` and `onCheckedChange` for controlled state, or `defaultChecked`
for uncontrolled state. `name`, `value`, and `required` are forwarded to Radix
for native form integration. Checked, enabled checkboxes submit their `value`
(default `"on"`); unchecked or disabled checkboxes are omitted.
Standard `aria-*` attributes are supported. Supply `aria-label` if no visible
label is present; it takes precedence over the legacy `ariaLabel` prop.

Wrap a checkbox in `Field` when it needs a label, hint, or validation error:

```tsx
import { Checkbox, Field } from "@jungvonmatt/ui";

<Field
  label="Accept the terms"
  hint="Required before creating your account."
  error={termsError}
>
  <Checkbox
    name="terms"
    value="accepted"
    required
    checked={accepted}
    onCheckedChange={setAccepted}
  />
</Field>;
```

`Field` places its label above the checkbox. Clicking the label toggles the
checkbox; hints and errors are associated through `aria-describedby`, and an
error sets `aria-invalid`. The application supplies validation errors; `Field`
does not validate values. Use one `Field` per checkbox, not one `Field` for a
group of checkboxes. Do not add a redundant wrapping label or `aria-label` when
the `Field` label already names the checkbox.

For an explicit ID, set `Field.htmlFor` and `Checkbox.id` to the same value.
Explicit supporting-text IDs are appended to the field descriptions, and an
explicit `aria-invalid` takes precedence. Outside `Field`, wrapping labels and
explicit ARIA attributes continue to work. Both controlled and uncontrolled
checkboxes support `Field` composition.

### Toggle

A controlled boolean switch.

```tsx
import { Toggle } from "@jungvonmatt/ui";

<label>
  Email notifications
  <Toggle checked={enabled} onCheckedChange={setEnabled} />
</label>;
```

`checked` and `onCheckedChange` are required. Supply `aria-label` when the
switch is not wrapped by a visible label.

### ToggleGroup

A controlled, single-select segmented control. Clicking the active item does
not clear the selection.

```tsx
import { ToggleGroup } from "@jungvonmatt/ui";

<ToggleGroup
  aria-label="Content filter"
  value={filter}
  onValueChange={setFilter}
  items={[
    { value: "all", label: "All" },
    { value: "mine", label: "Mine" },
  ]}
/>;
```

Each item has `value`, `label`, and an optional `icon`. For icon-only items,
`label` becomes the accessible name.

### ColorField

A controlled native color swatch paired with a hexadecimal text input.

```tsx
import { ColorField, Field } from "@jungvonmatt/ui";

<Field label="Accent" htmlFor="accent">
  <ColorField id="accent" label="Accent" value={accent} onChange={setAccent} />
</Field>;
```

`id`, `label`, `value`, and `onChange` are required. The component also accepts
`disabled` and `className`.

## Content

### Avatar

A circular profile image with an initials fallback. `name` provides the
accessible name and fallback initials; `src` is optional and a failed image
load also falls back to initials. `size` defaults to `"default"`; use
`"small"` for compact contexts such as table rows. `referrerPolicy` is passed
to the image; set `"no-referrer"` for external photo hosts that must not
receive the referring page address.

```tsx
import { Avatar } from "@jungvonmatt/ui";

<Avatar name="Ada Lovelace" src="/people/ada.jpg" />
<Avatar
  name="Ada Lovelace"
  src="https://photos.example.com/ada.jpg"
  referrerPolicy="no-referrer"
/>
<Avatar name="Grace Hopper" size="small" />
```

| Prop             | Type                                | Default         |
| ---------------- | ----------------------------------- | --------------- |
| `name`           | `string`                            | required        |
| `src`            | `string`                            | -               |
| `referrerPolicy` | Native `img` `referrerPolicy` value | Browser default |
| `size`           | `"default" \| "small"`              | `"default"`     |
| `className`      | `string`                            | -               |
| remaining props  | Native `span` props                 | -               |

`Avatar` is a client component to replace failed images with initials.
`className`, native props, and the forwarded ref target the root `span`.

### Table

Styled native HTML table elements, with no client boundary or data-management
dependency. Sorting, filtering, selection, and pagination are not included.
Every component forwards its ref, `className`, and native element props.

```tsx
import {
  TableContainer,
  Table,
  TableCaption,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@jungvonmatt/ui";

<TableContainer aria-label="Recent invoices">
  <Table className="min-w-[32rem]">
    <TableCaption>Recent invoices. Amounts in EUR.</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead scope="col">Invoice</TableHead>
        <TableHead scope="col" className="text-right">
          Amount
        </TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableHead scope="row">INV-001</TableHead>
        <TableCell className="text-right tabular-nums">250.00</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</TableContainer>;
```

| Component        | Native element | Purpose                                                  |
| ---------------- | -------------- | -------------------------------------------------------- |
| `TableContainer` | `div`          | Optional horizontal scroll region; requires `aria-label` |
| `Table`          | `table`        | Full-width table with small body typography              |
| `TableCaption`   | `caption`      | Visible description below the table                      |
| `TableHeader`    | `thead`        | Column header group with a soft surface                  |
| `TableBody`      | `tbody`        | Data rows                                                |
| `TableFooter`    | `tfoot`        | Optional summary rows with a soft surface                |
| `TableRow`       | `tr`           | Row with a hairline separator                            |
| `TableHead`      | `th`           | Column or row header                                     |
| `TableCell`      | `td`           | Data cell                                                |

Set `scope="col"` for column headers and `scope="row"` for row headers.
Name a table using `TableCaption`, `aria-label`, or `aria-labelledby`.
Use native `colSpan` and `rowSpan` where needed. For an empty table, keep
the column headers and render a message in a `TableCell` spanning the columns.

`TableContainer` is separate so `Table` always renders directly as a `table`.
The container defaults to `role="region"` and `tabIndex={0}` so keyboard users
can focus it and scroll horizontally. Give it a descriptive `aria-label` and
constrain the available width; use a minimum width on `Table` when its columns
need more room. Omit the container when horizontal scrolling is unnecessary.
`className` and refs target each component's own native element.

### Card

A structural content surface.

```tsx
import { Card } from "@jungvonmatt/ui";

<Card surface="soft">Default content</Card>
<Card surface="canvas">Content on a tinted parent</Card>
<Card surface="hairline">Content needing a subtle edge</Card>
```

`surface` is `"soft" | "canvas" | "hairline"` and defaults to `"soft"`.
Avoid nesting cards solely for decoration.

### SelectableCard

A button-like option card using `aria-pressed` for selection state.

```tsx
import { SelectableCard } from "@jungvonmatt/ui";

<SelectableCard
  selected={value === "client"}
  onClick={() => setValue("client")}
  label="Client / project-based"
  description="Work for an external client or brief."
/>;
```

| Prop          | Type                     | Required |
| ------------- | ------------------------ | -------- |
| `selected`    | `boolean`                | yes      |
| `label`       | `string`                 | yes      |
| `description` | `string`                 | no       |
| `icon`        | `ReactNode`              | no       |
| `density`     | `"default" \| "compact"` | no       |
| `hideCheck`   | `boolean`                | no       |

`density` defaults to `"default"`. Use `"compact"` for tighter option lists;
it reduces the card height, padding, icon size, and description type size.

### FilterChip

A compact filter label and value with a keyboard-focusable removal control.
Use `onRemove` for button-based removal, or `removeHref` for link-based removal.
These props are mutually exclusive. The remove control is named automatically
as `Remove filter: {label} {value}`; provide `removeLabel` to customize it.

```tsx
import { FilterChip } from "@jungvonmatt/ui";

<FilterChip
  label="Client"
  value="Example GmbH"
  onRemove={() => removeClientFilter()}
/>;
```

The chip is 28px tall with a sharp, soft-surface treatment. `className` and the
forwarded ref target its root `span`. Pair it with a separate text action when
the filter row also needs a "Clear filters" command.

### Badge

A compact status, metadata, or role label.

```tsx
import { Badge } from "@jungvonmatt/ui";

<Badge>Draft</Badge>
<Badge tone="ink">Admin</Badge>
<Badge tone="accent">Active</Badge>
<Badge tone="canvas">External</Badge>
```

`tone` is `"soft" | "ink" | "accent" | "canvas"` and defaults to `"soft"`.
Badges are intentionally fully rounded; other surfaces retain sharp corners.

## Menus

### AppSwitcher

A client component with a nine-dot trigger and a three-column menu of app links.
Use it through `Header.appSwitcher` or import `AppSwitcher` for standalone use:

```tsx
import { AppSwitcher } from "@jungvonmatt/ui";

<AppSwitcher
  aria-label="Switch apps"
  items={[
    { href: "https://offers.example.com", label: "Offers" },
    { href: "https://assets.example.com", label: "Assets" },
  ]}
/>;
```

| Prop            | Type                                              | Required / default                                                   |
| --------------- | ------------------------------------------------- | -------------------------------------------------------------------- |
| `items`         | `readonly AppSwitcherItem[]`                      | required                                                             |
| `aria-label`    | `string`                                          | required; names the trigger and menu                                 |
| `newTabLabel`   | `string`                                          | `"Opens in a new tab"`; screen-reader text appended to each app name |
| remaining props | Native button props, except `children` and `type` | optional                                                             |

Each item has a unique `href`, a `label`, and an optional `icon: ReactNode`.
Icons are decorative; labels name the links. Without an icon, the first
character of the label is displayed. Supply non-interactive icons and non-empty
labels. All app links open in a new tab with `rel="noopener noreferrer"`.
Translate `aria-label`, app labels, and `newTabLabel` in the consuming application.

The trigger supports Enter, Space, and ArrowDown. The visual grid retains standard
menu keyboard behavior: Up/Down move through apps in source order, Home/End jump
to the first/last item, and typing searches by label. Escape or clicking outside
dismisses the menu; Escape and app selection return focus to the trigger.
The panel is viewport-constrained and scrolls for long lists. An empty list
renders nothing. `className`, native button props, and the forwarded ref target
the trigger. From Server Components, pass serializable item data or
server-rendered icon elements, not icon component functions or event handlers.

### UserMenu

A responsive account menu built from the dropdown primitives. It shows initials
from the first two words of `displayName` (a user icon when blank), with the
display name and chevron visible from the `md` breakpoint. The menu opens
end-aligned and shows the full name and email above your supplied items.

```tsx
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
  UserMenu,
} from "@jungvonmatt/ui";

<UserMenu
  displayName="Alex Morgan"
  email="alex@example.com"
  aria-label="Account menu"
>
  <DropdownMenuItem asChild className="min-h-11">
    <a href="/profile">Profile</a>
  </DropdownMenuItem>
  <DropdownMenuSeparator />
  <DropdownMenuItem onSelect={signOut} className="min-h-11">
    Sign out
  </DropdownMenuItem>
</UserMenu>;
```

| Prop            | Type                                        | Required |
| --------------- | ------------------------------------------- | -------- |
| `displayName`   | `string`                                    | yes      |
| `email`         | `string`                                    | yes      |
| `aria-label`    | `string`                                    | yes      |
| `children`      | `ReactNode` (dropdown items and separators) | yes      |
| remaining props | Native button props, except `type`          | no       |

`className`, native button props, and the forwarded ref target the trigger.
The trigger has a minimum 44px hit area. Menu content is constrained to the
viewport and scrolls when height is limited; long identity text wraps.

Supply translated labels and menu items from the application. Use
`DropdownMenuItem asChild` for router links, including Next.js `Link`.
For logout, use an item's `onSelect` to invoke the application's sign-out
handler; do not nest a form button inside a menu item. This component has a
client boundary but no routing, authentication, or translation dependency.
Keep event handlers in an application Client Component, including handlers
that invoke a Next.js server action.

### DropdownMenu

A Radix compound component for grouped contextual actions.

```tsx
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@jungvonmatt/ui";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="secondary">Actions</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>Manage</DropdownMenuLabel>
    <DropdownMenuItem onSelect={edit}>Edit</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem onSelect={remove}>Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>;
```

Exports include `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuPortal`,
`DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuItem`,
`DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`,
`DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`,
`DropdownMenuLabel`, and `DropdownMenuSeparator`. Content defaults to
`align="start"` and `sideOffset={6}`. Radix provides keyboard navigation and
focus management.

#### Selection items

Use `DropdownMenuRadioGroup` with `DropdownMenuRadioItem` for one-of-many
choices such as sort order, and `DropdownMenuCheckboxItem` for independent
toggles such as visible columns. They expose `menuitemradio` /
`menuitemcheckbox` roles with `aria-checked`; do not toggle a decorative check
icon on a plain `DropdownMenuItem`. Both are controlled or uncontrolled through
Radix props (`value` / `onValueChange`, `checked` / `onCheckedChange`).

Selection items reserve a left indicator column for a consistent check mark.
Set `inset` on `DropdownMenuItem`, `DropdownMenuLabel`, or
`DropdownMenuSubTrigger` to align their text with selection items in the same
menu.

```tsx
const [sort, setSort] = useState("updated");

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="secondary">Sort</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel inset>Sort by</DropdownMenuLabel>
    <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
      <DropdownMenuRadioItem value="updated">Last updated</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="title">Title</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>;
```

Selecting an item closes the menu. To keep it open for several checkbox
changes, call `event.preventDefault()` in the item's `onSelect`.

#### Submenus

Compose `DropdownMenuSub`, `DropdownMenuSubTrigger`, and
`DropdownMenuSubContent` for nested flows such as Filter → field → value. The
sub-trigger shows a decorative chevron; Arrow Right opens and Arrow Left closes
the submenu.

```tsx
<DropdownMenuSub>
  <DropdownMenuSubTrigger>Client</DropdownMenuSubTrigger>
  <DropdownMenuSubContent>
    <DropdownMenuRadioGroup value={client} onValueChange={setClient}>
      <DropdownMenuRadioItem value="acme">Acme</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="globex">Globex</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuSubContent>
</DropdownMenuSub>
```

## Dialogs

### Dialog

A dismissible modal for focused tasks and supporting content.

```tsx
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@jungvonmatt/ui";

<Dialog>
  <DialogTrigger asChild>
    <Button>Edit profile</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogTitle>Edit profile</DialogTitle>
    <DialogDescription>
      Update the details shown to your team.
    </DialogDescription>
    <DialogClose asChild>
      <Button>Done</Button>
    </DialogClose>
  </DialogContent>
</Dialog>;
```

Exports include `Dialog`, `DialogTrigger`, `DialogPortal`, `DialogClose`,
`DialogOverlay`, `DialogContent`, `DialogTitle`, and `DialogDescription`.
`DialogContent` accepts `overlayClassName` for targeted overlay customization.
Always provide a title; add a description when supporting context is useful.

By default, opening a modal `Dialog` focuses its first focusable control. Tab
and Shift+Tab stay inside it. Escape or clicking the overlay dismisses it, and
closing restores focus to the trigger. Consumers can customize initial focus
with `DialogContent.onOpenAutoFocus`: prevent the default event and focus the
desired element through its ref.

`DialogContent` stays centered with a 1rem gutter on each side, up to `max-w-lg`.
Its height is limited to the dynamic viewport height minus 2rem. Long content
scrolls inside the dialog, including its actions, without scrolling the page
behind it. Keep an explicit close or cancel control reachable and let action
rows wrap on narrow screens, for example with
`className="mt-6 flex flex-wrap justify-end gap-2"`. Avoid fixed content heights
that prevent the dialog from shrinking on short screens. The `LongContent`
Storybook example demonstrates this behavior; resize it to a mobile viewport
and scroll to the final action.

### AlertDialog

A modal confirmation for destructive or otherwise irreversible actions. Use
clear action and cancellation labels that name the available choices.

```tsx
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@jungvonmatt/ui";

<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="danger">Delete project</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Delete this project?</AlertDialogTitle>
    <AlertDialogDescription>
      This action cannot be undone.
    </AlertDialogDescription>
    <AlertDialogCancel asChild>
      <Button>Cancel</Button>
    </AlertDialogCancel>
    <AlertDialogAction asChild>
      <Button variant="danger">Delete</Button>
    </AlertDialogAction>
  </AlertDialogContent>
</AlertDialog>;
```

Exports also include `AlertDialogPortal` and `AlertDialogOverlay`.

`AlertDialogContent` uses the same responsive sizing and internal scrolling as
`DialogContent`. Opening focuses `AlertDialogCancel` by default, so always
include a visible cancellation control. Tab and Shift+Tab remain inside the
confirmation. Clicking outside does not dismiss it; Escape cancels it without
invoking the action. Closing through cancellation, confirmation, or Escape
restores focus to the trigger. Its `LongContent` Storybook example demonstrates
scrolling to a wrapping action row on small screens.

## Notifications

### Toast

Composable Radix notifications with sharp corners, a canvas surface, a hairline
border, and no decorative shadow. Render one viewport within a shared provider.
Notification state belongs to your application; there is no imperative `toast()`
API or managed queue.

```tsx
"use client";

import { useState } from "react";
import {
  Button,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@jungvonmatt/ui";

export function ArchiveProject() {
  const [open, setOpen] = useState(false);
  const [archived, setArchived] = useState(false);

  return (
    <ToastProvider>
      <Button
        onClick={() => {
          setArchived(true);
          setOpen(true);
        }}
      >
        Archive project
      </Button>
      <p>{archived ? "Archived" : "Active"}</p>
      <Toast open={open} onOpenChange={setOpen}>
        <ToastTitle>Project archived</ToastTitle>
        <ToastDescription>
          The project is hidden from active projects.
        </ToastDescription>
        <div className="flex flex-wrap gap-2">
          <ToastAction
            altText="Restore the project from the archived projects page"
            onClick={() => setArchived(false)}
          >
            Undo
          </ToastAction>
          <ToastClose>Dismiss</ToastClose>
        </div>
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}
```

Exports: `ToastProvider`, `Toast`, `ToastViewport`, `ToastTitle`,
`ToastDescription`, `ToastAction`, `ToastClose`, and `ToastProps`. All Radix
props are preserved. Styled primitives forward refs, native props, and
`className`; actions and close controls support `asChild` for composition with
`Button` or an accessibly labelled `IconButton`.

| Primitive       | Key props and defaults                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------- |
| `ToastProvider` | `duration={5000}`, `swipeDirection="right"`, `swipeThreshold={50}`, `label="Notification"`        |
| `Toast`         | Controlled `open` / `onOpenChange` or `defaultOpen`; per-toast `duration`; `type="foreground"`    |
| `ToastViewport` | `hotkey={["F8"]}`, `label="Notifications ({hotkey})"`; bottom-right, full width up to `max-w-sm`  |
| `ToastAction`   | Required `altText` describing an alternative way to perform the action; clicking closes the toast |
| `ToastClose`    | Supply visible dismiss text or an accessible label for an icon-only control                       |

The viewport stacks notifications, scrolls on short screens, and keeps 1rem
padding on narrow screens. Override its placement or size with `className`.
Each toast needs a concise title; descriptions and actions are optional.
Radix announces foreground notifications assertively; use `type="background"`
for polite, non-urgent updates. Localize provider and viewport labels in your
application. Avoid duplicate providers for the same notification stack.

Opening does not steal focus. F8 focuses notifications, Escape dismisses the
focused toast, and pointer swipes dismiss in the provider's configured direction.
Auto-dismiss pauses while the pointer or keyboard focus is within the viewport,
or while the window is blurred. Set `duration={Infinity}` for persistent
notifications with a reachable dismiss control. Keep actions non-essential and
provide an alternative route described by `altText`; use `AlertDialog` when
the user must respond. Manage state and event handlers in a Client Component.

Toasts slide in from the provider's swipe direction and fade out on dismissal.
Completed swipes animate out from the current drag position; cancelled swipes
return smoothly to rest. Entrance and exit animations and the return transition
are disabled when `prefers-reduced-motion: reduce` is enabled.

## Conventions

- Prefer visible labels for form controls; use accessible labels when that is
  not possible.
- Pass decorative icons with `aria-hidden`.
- Keep one selected `ToggleGroup` item and manage controlled component state in
  the consuming application.
- Use the semantic component variants before adding local visual overrides.
- See [`../styles/README.md`](../styles/README.md) for tokens, typography, and
  stylesheet setup.
