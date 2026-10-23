import { useState, type PropsWithChildren } from "react";
import { Section } from "./Foundations";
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
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectableCard,
  SelectItem,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  Toggle,
  ToggleGroup,
} from "./ui";
import "./styles/overview.css";

export function PrimitivesOverview({
  whitelabel = false,
  children,
}: PropsWithChildren<{ whitelabel?: boolean }>) {
  const [checked, setChecked] = useState(true);
  const [toggle, setToggle] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [view, setView] = useState("all");
  const [magenta, setMagenta] = useState(whitelabel ? "#171717" : "#0a342d");
  const [accent, setAccent] = useState(whitelabel ? "#2563eb" : "#00eb73");
  const [selectedCard, setSelectedCard] = useState("client");

  return (
    <main className="overview-page">
      <div className="overview-shell">
        <header className="overview-header">
          <span className="overview-kicker">{whitelabel ? "WHITE-LABEL" : "PRIMITIVES"}</span>
          <h1>{whitelabel ? "White-Label UI" : "Overview"}</h1>
          <p>
            Explore the shared UI primitives and their variants. Import
            components from <code>@jungvonmatt/ui</code>.
          </p>
        </header>

        {children && <div className="overview-guide">{children}</div>}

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
            <RadioGroup aria-label="Visibility" defaultValue="private">
              <label className="checkbox-label">
                <RadioGroupItem value="private" />
                Private
              </label>
              <label className="checkbox-label">
                <RadioGroupItem value="public" />
                Public
              </label>
            </RadioGroup>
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
            <Field label={whitelabel ? "Ink" : "Magenta"} htmlFor="magenta">
              <ColorField
                id="magenta"
                label={whitelabel ? "Ink" : "Magenta"}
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

        <Section
          title="Table"
          description="Native table semantics, clear headers, and hairline row separators. Scroll horizontally on narrow screens."
        >
          <TableContainer aria-label="Project overview">
            <Table className="min-w-[32rem]">
              <TableCaption>Current projects and their owners.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead scope="col">Project</TableHead>
                  <TableHead scope="col">Owner</TableHead>
                  <TableHead scope="col">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableHead scope="row">Brand platform</TableHead>
                  <TableCell>Ada Lovelace</TableCell>
                  <TableCell><Badge tone="accent">Active</Badge></TableCell>
                </TableRow>
                <TableRow>
                  <TableHead scope="row">Website launch</TableHead>
                  <TableCell>Alex Morgan</TableCell>
                  <TableCell><Badge>Planned</Badge></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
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
