import type { Meta, StoryObj } from "@storybook/react-vite";
import { Section } from "./Foundations";
import { PrimitivesOverview } from "./PrimitivesOverview";
import { Header } from "./ui";

const meta = {
  title: "White-Label/Overview",
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    theme: "whitelabel",
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  render: () => (
    <PrimitivesOverview whitelabel>
      <Section
        title="One package, two themes"
        description="The same React components and accessible interactions, without the JvM brand styling."
      >
        <p>
          This page uses the actual whitelabel stylesheet: classic blue accents,
          neutral surfaces, system fonts, and sentence-case headlines. It does not declare
          or load Carloschi fonts. Semantic status colors, such as success green
          and error red, remain available.
        </p>
        <pre className="package-import">
          <code>pnpm add @jungvonmatt/ui</code>
        </pre>
        <pre className="package-import">
          <code>{'@import "@jungvonmatt/ui/whitelabel.css";'}</code>
        </pre>
        <p>
          Import this once from your application root stylesheet instead of
          the standard theme, not alongside it. Both themes require Tailwind
          CSS v4 and include its global Preflight reset and component scanning.
        </p>
        <pre className="package-import">
          <code>{`import { Button, Field, Input } from "@jungvonmatt/ui";

<Field label="Display name">
  <Input name="displayName" />
</Field>
<Button variant="primary">Save changes</Button>`}</code>
        </pre>
      </Section>

      <Section
        title="Bring your own branding"
        description="Theme selection changes styling, not component content. The default Header and Logo still use JvM branding."
      >
        <p>
          Pass <code>brand={"{null}"}</code> for a product-only header, as shown
          below, or supply your own decorative logo through <code>brand</code>.
          Use <code>brandLabel</code> to customize the home link&apos;s accessible
          name.
        </p>
        <pre className="package-import">
          <code>{`<Header productName="Workspace" homeHref="/" brand={null} />`}</code>
        </pre>
        <Header productName="Workspace" homeHref="#workspace" brand={null} />
      </Section>

      <Section title="Customize with tokens">
        <p>
          Override CSS variables after the theme import to use your own colors
          and fonts. Keep accent-foreground text readable on both accent and
          hover surfaces, with at least 4.5:1 contrast for normal text.
        </p>
        <pre className="package-import">
          <code>{`:root {
  --font-body: "Your Font", system-ui, sans-serif;
  --font-headline: "Your Font", system-ui, sans-serif;
  --color-accent: #1d4ed8;
  --color-accent-strong: #1e40af;
  --color-accent-foreground: #ffffff;
}`}</code>
        </pre>
        <h3 className="text-headline">Headlines in sentence case</h3>
        <p className="text-body">Body text uses your system font by default.</p>
      </Section>
    </PrimitivesOverview>
  ),
};
