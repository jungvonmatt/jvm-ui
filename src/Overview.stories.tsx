import type { Meta, StoryObj } from "@storybook/react-vite";
import { Section } from "./Foundations";
import "./styles/overview.css";

const meta = {
  title: "Design System/Overview",
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  render: () => (
    <main className="overview-page">
      <div className="overview-shell overview-guide">
        <header className="overview-header">
          <span className="overview-kicker">DESIGN SYSTEM</span>
          <h1>@jungvonmatt/ui</h1>
          <p>
            Concrete implementations of colors, typography, primitives, and
            components, designed to align with the Jung von Matt corporate
            identity, for use within internal tooling.
          </p>
          <p>
            Distributed via{" "}
            <a
              style={{ textDecoration: "underline" }}
              href="https://www.npmjs.com/package/@jungvonmatt/ui"
              target="_blank"
            >
              🔗 NPM
            </a>
            , the package contains a core set of primitives and components to
            ensure UI consistency across custom internal apps.
          </p>
        </header>

        <Section
          title="Get started"
          description="Use React 18 or later and Tailwind CSS v4. Install the package in your application."
        >
          <pre className="package-import">
            <code>pnpm add @jungvonmatt/ui</code>
          </pre>
          <p>
            Import the theme once from your root stylesheet, as shown above. It
            includes design tokens, component styles, the Carloschi fonts, and
            Tailwind Preflight. Preflight is a global reset, so review its
            effect on existing application styles.
          </p>
          <div className="package-import">
            <span>Import once at the application root</span>
            <code>@import &quot;@jungvonmatt/ui/theme.css&quot;;</code>
          </div>
          <p>Import components from the single public package entry point:</p>
          <pre className="package-import">
            <code>{`import { Button, Field, Input } from "@jungvonmatt/ui";

export function ProfileForm() {
  return (
    <form>
      <Field label="Display name" hint="Shown to your team.">
        <Input name="displayName" autoComplete="name" required />
      </Field>
      <Button type="submit" variant="primary">Save changes</Button>
    </form>
  );
}`}</code>
          </pre>
          <p>
            Your application owns validation, submission, routing,
            authentication, and translated labels. The library provides the UI
            building blocks.
          </p>
        </Section>

        <Section
          title="Light and dark mode"
          description="The standard theme follows the system preference by default."
        >
          <p>
            Set <code>data-theme</code> on the document root to override the
            system mode. A frontend theme control can update this attribute;
            the library does not include a theme provider or toggle component.
          </p>
          <pre className="package-import">
            <code>{`<html data-theme="dark">`}</code>
          </pre>
          <p>
            Use <code>data-theme="light"</code> to force light mode. Remove the
            attribute to resume following the system preference.
          </p>
          <pre className="package-import">
            <code>{`document.documentElement.dataset.theme = "dark"; // or "light"
delete document.documentElement.dataset.theme; // follow system preference`}</code>
          </pre>
        </Section>

        <Section
          title="Find your way around"
          description="Start with the foundations, then choose an existing component before creating a local alternative."
        >
          <ul>
            <li>
              <a href="./?path=/story/foundations-colors--colors" target="_top">
                Foundations / Colors
              </a>{" "}
              covers the brand palette and semantic status pairs.
            </li>
            <li>
              <a
                href="./?path=/story/foundations-typography--typography"
                target="_top"
              >
                Foundations / Typography
              </a>{" "}
              shows the semantic type scale and font usage.
            </li>
            <li>
              <a
                href="./?path=/story/primitives-overview--overview"
                target="_top"
              >
                Primitives / Overview
              </a>{" "}
              brings the component examples together. Open individual component
              stories for focused variants and interaction states.
            </li>
          </ul>
        </Section>

        <Section title="Choose and compose components">
          <ul>
            <li>
              Use <code>Button</code> for text actions and{" "}
              <code>IconButton</code> for familiar icon-only actions. Keep one
              primary action per view.
            </li>
            <li>
              Use <code>SelectableCard</code> for option cards,{" "}
              <code>Toggle</code> for boolean settings, and{" "}
              <code>ToggleGroup</code> for one-of-many segmented choices.
            </li>
            <li>
              Prefer component props and variants over local style overrides.
              Keep corners sharp, surfaces restrained, and action labels in
              sentence case. Avoid decorative shadows and nested cards.
            </li>
            <li>
              <code>Toggle</code> and <code>ToggleGroup</code> are controlled:
              provide their value and change handler. Update{" "}
              <code>SelectableCard.selected</code> from your application state.{" "}
              <code>Checkbox</code> and <code>Select</code> support both
              controlled and uncontrolled usage.
            </li>
          </ul>
        </Section>

        <Section
          title="Build accessible interfaces"
          description="The primitives provide accessible behavior; their labels, content, and composition still need care."
        >
          <ul>
            <li>
              Wrap <code>Input</code>, <code>Textarea</code>, or{" "}
              <code>Select</code> in <code>Field</code> to connect labels,
              hints, errors, and invalid state. If you set{" "}
              <code>Field.htmlFor</code>, give the control the same{" "}
              <code>id</code>.
            </li>
            <li>
              Give every <code>IconButton</code> an <code>aria-label</code>.
              Label toggles, checkboxes, and selects when there is no visible
              label, and mark decorative icons with <code>aria-hidden</code>.
            </li>
            <li>
              Preserve keyboard navigation, visible focus indicators, and Radix
              focus management in menus and dialogs. Test the complete flow with
              a keyboard, not just a pointer.
            </li>
            <li>
              Keep essential instructions in visible hints rather than only in
              tooltips. Pair semantic foreground and surface tokens and preserve
              at least 4.5:1 contrast for normal text.
            </li>
          </ul>
        </Section>

        <Section title="Customize with tokens">
          <p>
            Use CSS custom properties in authored styles, or matching Tailwind
            utilities such as <code>bg-surface-soft</code> and{" "}
            <code>text-ink</code>. Override tokens after the theme import rather
            than targeting component internals.
          </p>
          <pre className="package-import">
            <code>{`@import "@jungvonmatt/ui/theme.css";

:root {
  --font-size-title: 1.375rem;
}`}</code>
          </pre>
          <p>
            Use <code>text-display</code>, <code>text-headline</code>,{" "}
            <code>text-title</code>, <code>text-body</code>, and{" "}
            <code>text-small</code> for semantic typography. Carloschi is
            bundled; no separate font installation is required.
          </p>
        </Section>

        <Section title="React and Next.js">
          <p>
            Use the same <code>@jungvonmatt/ui</code> import in React and
            Next.js App Router applications. There is no separate server-only
            entry point. Presentational components such as <code>Badge</code>,{" "}
            <code>Card</code>, <code>Button</code>, and <code>Header</code> are
            server-compatible. Interactive controls provide their own client
            boundaries.
          </p>
          <p>
            Pass serializable props from Server Components to Client Components.
            Define state, event handlers, and router-link renderers in the
            appropriate Client Component rather than passing functions across
            that boundary.
          </p>
        </Section>

        <Section title="Reference and contribution">
          <ul>
            <li>
              Component APIs and examples:{" "}
              <code>@jungvonmatt/ui/components.md</code>.
            </li>
            <li>
              Tokens, typography, fonts, and customization:{" "}
              <code>@jungvonmatt/ui/styles.md</code>.
            </li>
            <li>
              AI-assisted integration guidance:{" "}
              <code>node_modules/@jungvonmatt/ui/AGENTS.md</code>.
            </li>
            <li>
              Contributing to the library? Add stories alongside components, run{" "}
              <code>pnpm typecheck</code>, <code>pnpm lint</code>,{" "}
              <code>pnpm test</code>, and <code>pnpm build</code>, and add a
              changeset for user-facing package changes.
            </li>
          </ul>
          <p>
            See the{" "}
            <a href="https://github.com/jungvonmatt/jvm-ui">
              GitHub repository
            </a>{" "}
            for source, release policies, and issue reporting.
          </p>
        </Section>
      </div>
    </main>
  ),
};
