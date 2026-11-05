# @jungvonmatt/ui component requests from JVM Offers

Source: JVM Offers dashboard library toolbar (Linear-style filters), built against `@jungvonmatt/ui@0.5.0`.

Each item below is currently hand-rolled in the Offers app because the package has no equivalent. Workarounds live in:

- `application/src/components/offer-filters.tsx` (toolbar: search, toggle groups, filter and sort menus, chips)
- `application/src/components/offer-list.tsx` (table pills, empty state)
- `application/src/components/ui/avatar.tsx` (local Avatar)

Suggested priority: **1–3 remove most of the custom code in the filter toolbar.**

---

## 1. `SearchInput` (high)

**Today:** `Input type="search"` with an absolutely positioned Lucide `Search` icon, a `/` shortcut hint, a visually hidden `<label>`, and an Escape-to-clear handler.

**Proposal:**

```tsx
<SearchInput
  aria-label="Search" // or label + visually hidden option
  value={text}
  onValueChange={setText}
  onDebouncedChange={apply} // optional, with debounceMs (default ~250)
  debounceMs={250}
  shortcut="/" // optional: renders <Kbd>, focuses on keypress outside inputs
  clearable // optional clear button; Escape clears
  placeholder="PSP number, Project, Client"
/>
```

**Requirements:**

- Uses `.input` styling and height so it aligns with `ToggleGroup` and `Button` (both ~38px today).
- Leading search icon slot. Optional trailing slot for a shortcut hint or clear button.
- Forwards `ref`; keeps `name` for no-JS `GET` form fallback.
- Shortcut ignores keypresses from inputs, textareas, selects and contenteditable, and ignores modifier keys.

**Alternative:** add `leadingIcon` / `trailing` slots to `Input` and build `SearchInput` on top.

## 2. `FilterChip` (high)

**Today:** a `span` on `bg-surface-soft` with a muted field label, a value, and an `X` link for removal.

**Proposal:**

```tsx
<FilterChip
  label="Client"                    // muted field name
  value="Example GmbH"
  onRemove={() => …}                // or removeHref for link-based removal
  removeLabel="Remove filter: Client Example GmbH"
/>
```

**Requirements:**

- Compact height (~28px), sharp corners to match the system.
- The remove control is a real button or link with an accessible name, and has a focus style.
- Optionally pairs with a "Clear filters" text action in a chip row.

## 3. Selection items for `DropdownMenu` (high)

**Today:** Client and Sort menus use plain `DropdownMenuItem` with a `Check` icon toggled by opacity. Screen readers get no checked state.

**Proposal:** wrap the existing Radix primitives.

- `DropdownMenuRadioGroup` and `DropdownMenuRadioItem`, for single choice such as sort order or client. Exposes `aria-checked`.
- `DropdownMenuCheckboxItem`, for future multi-select filters.
- `DropdownMenuSub`, `DropdownMenuSubTrigger` and `DropdownMenuSubContent`, for a Linear-style Filter → field → value flow.
- A consistent check indicator and reserved indicator column so labels align.

## 4. `Combobox` / `Command` menu (medium)

**Today:** the client filter is a scrolling menu capped at `max-h-80`. This will not scale to many clients.

**Proposal:** a searchable menu built on a popover:

- type to filter, arrow keys to move, Enter to select
- empty-result message
- optional grouping and section labels

Usable inside the Filter menu, or standalone as a select.

## 5. `ToggleGroup` improvements (medium)

**Today:** `items[].label` is `string`, so muted counts (`Drafts 30`) cannot be styled. Counts were dropped for this reason.

**Proposal:**

- `label: ReactNode`, or a dedicated `count?: number` rendered muted, using tabular numbers.
- `size?: "default" | "sm"` for dense toolbars, especially when two groups sit side by side.
- Keep `role="radiogroup"` / `role="radio"` semantics.

## 6. `Kbd` (low)

**Today:** an inline `<kbd>` with ad hoc classes for the `/` hint.

**Proposal:** a small styled keyboard-hint element, reusable in inputs, menus and tooltips (`<Kbd>/</Kbd>`, `<Kbd>⌘K</Kbd>`).

## 7. `Button` size option (low)

**Proposal:** `size?: "default" | "sm"` (and matching `IconButton`) for dense toolbars such as the Filter and Sort triggers. Avoids per-app height and padding overrides.

## 8. `Toolbar` / `FilterBar` layout (optional)

A wrapping row with left and right groups and an optional secondary row for active filter chips. Mostly layout, but it would standardise spacing across dashboards. Clipper and Offers both have one.

---

## Related gaps seen in the Offer table

### 9. `Badge` status tones (medium)

**Today:** margin and Draft/Sent pills are hand-rolled `rounded-full px-2 py-0.5 text-xs` spans using `bg-success-surface text-success-foreground`, and the warning and error equivalents.

**Proposal:** add `tone: "success" | "warning" | "error"` (and possibly `"muted"`) to `Badge`, using the existing semantic tokens.

### 10. `Avatar` (medium)

**Today:** the Offers app ships its own `ui/avatar.tsx`: initials fallback, image `src`, `size="small"`.

**Proposal:** move it into the package. The `rounded-full` exception is already documented in DESIGN.md for avatars.

### 11. `EmptyState` (low)

**Today:** `Card surface="soft"` + title + optional description + a link action, repeated across screens.

**Proposal:**

```tsx
<EmptyState title="No Offers match these filters." description="…" action={<Link …>Clear filters</Link>} />
```

### 12. Sortable `TableHead` (low, future)

A header button with a sort-direction indicator and `aria-sort`, for click-to-sort columns.

---

## Notes for implementation

- All controls in a toolbar row should share one height (currently ~38px via `.input`, `.btn` and `ToggleGroup` `h-9.5`). Any `sm` size should be consistent across `Button`, `IconButton`, `ToggleGroup`, `SearchInput` and `FilterChip`.
- Follow the existing DESIGN.md rules: sharp corners (except avatars, badges and switches), surface contrast instead of borders, Lucide icons at `strokeWidth={1.5}`.
- Once published, Offers will replace the local workarounds in `offer-filters.tsx` and `offer-list.tsx`.
