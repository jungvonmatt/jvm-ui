import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  Building2,
  Check,
  CircleMinus,
  Layers3,
  Pencil,
  Plus,
  Settings,
  Share2,
  Trash2,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  ColorField,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Field,
  IconButton,
  Input,
  Select,
  SelectableCard,
  SelectItem,
  Textarea,
  Toggle,
  ToggleGroup,
} from "./ui";
import "./styles/overview.css";

const meta = {
  title: "Design System",
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const palette = [
  {
    name: "Ink",
    token: "--color-ink",
    utility: "bg-ink / text-ink",
    value: "#0a342d",
  },
  {
    name: "Accent",
    token: "--color-accent",
    utility: "bg-accent / text-accent",
    value: "#00eb73",
  },
  {
    name: "Accent strong",
    token: "--color-accent-strong",
    utility: "bg-accent-strong",
    value: "#00cf65",
  },
  {
    name: "Canvas",
    token: "--color-canvas",
    utility: "bg-canvas / text-canvas",
    value: "#ffffff",
  },
  {
    name: "Surface soft",
    token: "--color-surface-soft",
    utility: "bg-surface-soft",
    value: "#f0f4f9",
  },
  {
    name: "Surface mute",
    token: "--color-surface-mute",
    utility: "bg-surface-mute",
    value: "#dfe6ef",
  },
  {
    name: "Soft",
    token: "--color-soft",
    utility: "bg-soft",
    value: "#e8edf4",
  },
] as const;

const statuses = [
  { name: "Error", token: "error" },
  { name: "Warning", token: "warning" },
  { name: "Success", token: "success" },
  { name: "Info", token: "info" },
] as const;

function Section({
  title,
  description,
  children,
}: React.PropsWithChildren<{ title: string; description?: string }>) {
  return (
    <section className="overview-section">
      <div className="overview-section__heading">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

function DesignSystemOverview() {
  const [checked, setChecked] = useState(true);
  const [toggle, setToggle] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [view, setView] = useState("all");
  const [magenta, setMagenta] = useState("#0a342d");
  const [accent, setAccent] = useState("#00eb73");
  const [selectedCard, setSelectedCard] = useState("client");

  return (
    <main className="overview-page">
      <div className="overview-shell">
        <header className="overview-header">
          <span className="overview-kicker">DESIGN SYSTEM</span>
          <h1>@jungvonmatt/ui</h1>
          <p>
            Concrete implementations of colors, typography, and primitives. New
            UI work should import from <code>@jungvonmatt/ui</code>. If a
            pattern already exists here, add it here first, then use it.
          </p>
          <div className="package-import">
            <span>Import once at the application root</span>
            <code>@import &quot;@jungvonmatt/ui/theme.css&quot;;</code>
          </div>
        </header>

        <Section
          title="Colors"
          description="Use the CSS custom property in authored CSS, or the matching utility when consuming the Tailwind theme."
        >
          <div
            className="palette"
            role="list"
            aria-label="Jung von Matt color palette"
          >
            {palette.map((color) => (
              <div className="palette-item" role="listitem" key={color.name}>
                <div
                  className="palette-swatch"
                  style={{ background: color.value }}
                  aria-label={`${color.name}: ${color.value}`}
                />
                <strong>{color.name}</strong>
                <code>{color.token}</code>
                <code>{color.utility}</code>
                <span>{color.value}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Semantic states"
          description="Pair each status foreground with its surface. Both tokens can be overridden without changing component internals."
        >
          <div className="status-grid" role="list" aria-label="Semantic states">
            {statuses.map((status) => (
              <div
                className="status-swatch"
                role="listitem"
                key={status.name}
                style={{
                  color: `var(--color-${status.token}-foreground)`,
                  background: `var(--color-${status.token}-surface)`,
                }}
              >
                <strong>{status.name}</strong>
                <code>{`--color-${status.token}-foreground`}</code>
                <code>{`--color-${status.token}-surface`}</code>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Typography"
          description="Semantic classes ship in theme.css and use the overridable --font-size-*, --font-body, and --font-headline tokens."
        >
          <div className="type-specimen">
            <div className="type-specimen__row">
              <p className="text-display">Display 56</p>
              <code>.text-display</code>
            </div>
            <div className="type-specimen__row">
              <p className="text-headline">Headline 32</p>
              <code>.text-headline</code>
            </div>
            <div className="type-specimen__row">
              <p className="text-title">Title 20</p>
              <code>.text-title</code>
            </div>
            <div className="type-specimen__row">
              <p className="text-body">
                Body 16 — the quick brown fox jumps over the lazy dog.
              </p>
              <code>.text-body</code>
            </div>
            <div className="type-specimen__row">
              <p className="text-small">
                Small 14 — secondary copy, hints, captions.
              </p>
              <code>.text-small</code>
            </div>
            <p className="type-note">
              One typeface (Carloschi), three weights max: 400 / 600 / 700.
              Headlines are uppercase.
            </p>
          </div>
        </Section>

        <Section
          title="Buttons"
          description="Sentence case. No uppercase. No borders. Sharp corners. One primary per view."
        >
          <div className="component-row">
            <Button variant="primary">Save changes</Button>
            <Button variant="secondary">Cancel</Button>
            <Button variant="ghost">Open settings</Button>
            <Button variant="danger">Delete</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
            <Button variant="primary">
              <Plus aria-hidden />
              With icon
            </Button>
          </div>
        </Section>

        <Section
          title="Icon buttons"
          description="Square hit-area. Always require an aria-label."
        >
          <div className="component-row">
            <IconButton variant="primary" aria-label="Remove">
              <CircleMinus aria-hidden />
            </IconButton>
            <IconButton variant="secondary" aria-label="Edit">
              <Pencil aria-hidden />
            </IconButton>
            <IconButton variant="ghost" aria-label="Settings">
              <Settings aria-hidden />
            </IconButton>
            <IconButton variant="danger" aria-label="Delete">
              <Trash2 aria-hidden />
            </IconButton>
            <IconButton variant="ghost" aria-label="Share">
              <Share2 aria-hidden />
            </IconButton>
          </div>
        </Section>

        <Section title="Form fields">
          <div className="form-grid">
            <Field label="Display name" hint="Shown on cards and exports.">
              <Input defaultValue="Ada Lovelace" />
            </Field>
            <Field label="Email" error="Required">
              <Input type="email" placeholder="you@example.com" />
            </Field>
            <Field label="Notes" className="form-grid__wide">
              <Textarea placeholder="Anything to add..." rows={4} />
            </Field>
          </div>
        </Section>

        <Section title="Selection">
          <div className="selection-grid">
            <Field label="Favorite color">
              <Select defaultValue="green">
                <SelectItem value="green">Green</SelectItem>
                <SelectItem value="ink">Ink</SelectItem>
                <SelectItem value="white">White</SelectItem>
              </Select>
            </Field>
            <label className="checkbox-label">
              <Checkbox checked={checked} onCheckedChange={setChecked} />I agree
              to the terms
            </label>
          </div>
        </Section>

        <Section
          title="Boolean toggle"
          description="Use for binary preferences. Sharp track, round thumb."
        >
          <div className="toggle-list">
            <label>
              <span>Make visible in list</span>
              <Toggle checked={toggle} onCheckedChange={setToggle} />
            </label>
            <label>
              <span>Email notifications</span>
              <Toggle
                checked={notifications}
                onCheckedChange={setNotifications}
              />
            </label>
            <label>
              <span>Disabled</span>
              <Toggle
                checked={false}
                onCheckedChange={() => undefined}
                disabled
              />
            </label>
          </div>
        </Section>

        <Section
          title="Segmented toggles"
          description="Single select that stays active. Selection is the divider; the active state is always strong."
        >
          <ToggleGroup
            aria-label="Content filter"
            value={view}
            onValueChange={setView}
            items={[
              { value: "all", label: "All" },
              { value: "mine", label: "Mine" },
              { value: "shared", label: "Shared with me" },
            ]}
          />
        </Section>

        <Section
          title="Dropdown menu"
          description="Use for grouped, contextual actions. Sharp corners, hairline border, surface item highlight."
        >
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary">Actions</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Manage</DropdownMenuLabel>
              <DropdownMenuItem>
                <Pencil aria-hidden />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Share2 aria-hidden />
                Share
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Trash2 aria-hidden />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Section>

        <Section title="Color picker">
          <div className="color-fields">
            <Field label="Magenta" htmlFor="magenta">
              <ColorField
                id="magenta"
                label="Magenta"
                value={magenta}
                onChange={setMagenta}
              />
            </Field>
            <Field label="Accent" htmlFor="accent">
              <ColorField
                id="accent"
                label="Accent"
                value={accent}
                onChange={setAccent}
              />
            </Field>
          </div>
        </Section>

        <Section title="Cards">
          <div className="cards-grid">
            <Card>
              <h3>Soft surface</h3>
              <p>
                Default. Used on canvas pages to separate content without
                borders.
              </p>
            </Card>
            <div className="card-stage">
              <Card surface="canvas">
                <h3>Canvas surface</h3>
                <p>Use within a soft parent area.</p>
              </Card>
            </div>
            <Card surface="hairline">
              <h3>Hairline</h3>
              <p>Transparent fill with a subtle structural edge.</p>
            </Card>
          </div>
        </Section>

        <Section
          title="Selectable cards"
          description="Tap to select options in single- or multi-pick lists. Selected state uses the strongest contrast."
        >
          <div className="selectable-list">
            <SelectableCard
              selected={selectedCard === "client"}
              onClick={() => setSelectedCard("client")}
              icon={<Building2 aria-hidden />}
              label="Client / project-based"
              description="Work that is an external client or specific brief."
            />
            <SelectableCard
              selected={selectedCard === "internal"}
              onClick={() => setSelectedCard("internal")}
              icon={<Layers3 aria-hidden />}
              label="Internal organisation"
              description="An internal initiative or capability build."
            />
          </div>
        </Section>

        <Section
          title="Badges"
          description="Small, fully rounded pills for status, metadata, or role labels. Sentence case."
        >
          <div className="badge-rows">
            <div>
              <Badge>Default</Badge>
              <Badge tone="ink">Ink</Badge>
              <Badge tone="accent">Accent</Badge>
              <Badge tone="canvas">Canvas</Badge>
            </div>
            <div>
              <Badge>
                <Check aria-hidden />
                Admin
              </Badge>
              <Badge tone="ink">
                <Check aria-hidden />
                Member
              </Badge>
              <Badge tone="accent">
                <Check aria-hidden />
                Active
              </Badge>
            </div>
          </div>
        </Section>
      </div>
    </main>
  );
}

export const Overview: Story = {
  render: () => <DesignSystemOverview />,
};
