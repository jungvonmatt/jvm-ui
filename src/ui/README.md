# UI components

React primitives exported by `@jungvonmatt/ui`. Components use the tokens and
classes from the package Tailwind theme. Import it from the application's
Tailwind stylesheet:

```css
@import "@jungvonmatt/ui/theme.css";
```

All components accept `className` where the underlying API supports it. Native
HTML props are forwarded unless noted otherwise.

## React Server Components

Import every component from `@jungvonmatt/ui`, including in Next.js App Router
applications; no component subpath imports are required. `Badge`, `Card`,
`Logo`, `Button`, and `IconButton` are server-compatible. Interactive controls
have their own client boundaries, so pass only serializable props to them from
Server Components.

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

| Prop       | Type        | Required |
| ---------- | ----------- | -------- |
| `label`    | `string`    | yes      |
| `htmlFor`  | `string`    | no       |
| `children` | `ReactNode` | yes      |
| `hint`     | `string`    | no       |
| `error`    | `string`    | no       |

`Field` generates its associations by default. Set `htmlFor` when a control
needs a specific ID, and pass the same value as the control's `id`. Explicit
`aria-describedby` values on a control are appended to Field's supporting-text
IDs, while an explicit `aria-invalid` value takes precedence.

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
`DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuLabel`, and
`DropdownMenuSeparator`. Content defaults to `align="start"` and
`sideOffset={6}`. Radix provides keyboard navigation and focus management.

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

## Conventions

- Prefer visible labels for form controls; use accessible labels when that is
  not possible.
- Pass decorative icons with `aria-hidden`.
- Keep one selected `ToggleGroup` item and manage controlled component state in
  the consuming application.
- Use the semantic component variants before adding local visual overrides.
- See [`../styles/README.md`](../styles/README.md) for tokens, typography, and
  stylesheet setup.
