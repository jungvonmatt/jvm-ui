import type { PropsWithChildren } from "react";

export function FoundationPage({
  title,
  children,
}: PropsWithChildren<{ title: string }>) {
  return (
    <main className="overview-page">
      <div className="overview-shell">
        <header className="overview-header">
          <span className="overview-kicker">FOUNDATIONS</span>
          <h1>{title}</h1>
          <div className="package-import">
            <span>Import once at the application root</span>
            <code>@import &quot;@jungvonmatt/ui/theme.css&quot;;</code>
          </div>
        </header>
        {children}
      </div>
    </main>
  );
}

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
    value: "#f8f8f8",
  },
  {
    name: "Surface mute",
    token: "--color-surface-mute",
    utility: "bg-surface-mute",
    value: "#e8e8e8",
  },
  {
    name: "Soft",
    token: "--color-soft",
    utility: "bg-soft",
    value: "#f0f0f0",
  },
] as const;

const statuses = [
  { name: "Error", token: "error" },
  { name: "Warning", token: "warning" },
  { name: "Success", token: "success" },
  { name: "Info", token: "info" },
] as const;

export function Section({
  title,
  description,
  children,
}: PropsWithChildren<{ title: string; description?: string }>) {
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

export function ColorsContent() {
  return (
    <>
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
                style={{ background: `var(${color.token})` }}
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
    </>
  );
}

export function TypographyContent() {
  return (
    <Section
      title="Typography"
      description="Semantic classes ship in theme.css and use the overridable --font-size-*, --font-body, and --font-headline tokens."
    >
      <div className="type-specimen">
        <div className="type-specimen__row">
          <p className="text-hero">Hero 96</p>
          <code>.text-hero</code>
        </div>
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
        <div className="type-specimen__row">
          <p className="text-eyebrow">Eyebrow 11 — Eyebrows, labels.</p>
          <code>.text-eyebrow</code>
        </div>
        <p className="type-note">
          Carloschi body uses weights 400 / 600. Hero uses Carloschi Headline at
          weight 900 and is fixed uppercase.
        </p>
      </div>
    </Section>
  );
}
