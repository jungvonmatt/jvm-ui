import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId, useState } from "react";
import {
  Button,
  Checkbox,
  Field,
  Input,
  Select,
  SelectItem,
  HelpTooltip,
  Textarea,
  Toggle,
  TooltipProvider,
} from "./ui";

const meta = {
  title: "Form Example/Project settings",
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function SettingsFormExample() {
  const confidentialId = useId();
  const [confidential, setConfidential] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <TooltipProvider delayDuration={200}>
      <form
        aria-label="Project settings"
        className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6"
        onChange={() => setSaved(false)}
        onSubmit={(event) => {
          event.preventDefault();
          setSaved(true);
        }}
      >
        <h1 className="text-headline">Project settings</h1>
        <p className="text-body">
          There is no library Form component: use a native <code>&lt;form&gt;</code>
          {" "}with your preferred form provider. The library handles accessible
          fields; your app owns form state, validation, and submission.
        </p>
        <Field
          label="Project name"
          hint="Required. Use the name your team recognises."
        >
          <Input name="projectName" defaultValue="Brand launch" required />
        </Field>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="Status"
            labelAccessory={
              <HelpTooltip label="About status">
                <dl className="space-y-2">
                  <div>
                    <dt className="font-semibold">Draft</dt>
                    <dd>Work in progress.</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Active</dt>
                    <dd>Team assembled and operational.</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Archived</dt>
                    <dd>No longer active.</dd>
                  </div>
                </dl>
              </HelpTooltip>
            }
          >
            <Select
              name="status"
              defaultValue="draft"
              onValueChange={() => setSaved(false)}
            >
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </Select>
          </Field>
          <Field
            label="Visibility"
            hint="Controls who can view this project."
            labelAccessory={
              <HelpTooltip label="About visibility">
                Private projects are visible only to you. Restricted projects
                are visible to assigned team members.
              </HelpTooltip>
            }
          >
            <Select
              name="visibility"
              defaultValue="restricted"
              onValueChange={() => setSaved(false)}
            >
              <SelectItem value="private">Private</SelectItem>
              <SelectItem value="restricted">Restricted</SelectItem>
              <SelectItem value="public">Public</SelectItem>
            </Select>
          </Field>
        </div>
        <Field
          label="Notes"
          hint="Optional. Never include passwords or access tokens."
        >
          <Textarea name="notes" rows={3} />
        </Field>
        <Field
          label="Confidential"
          htmlFor={confidentialId}
          labelAccessory={
            <HelpTooltip label="About confidentiality">
              The notice appears on exported images and in the diagram header.
            </HelpTooltip>
          }
        >
          <Toggle
            id={confidentialId}
            aria-describedby={`${confidentialId}-hint`}
            checked={confidential}
            onCheckedChange={(value) => {
              setConfidential(value);
              setSaved(false);
            }}
          />
          <p
            id={`${confidentialId}-hint`}
            className="text-xs text-muted-foreground"
          >
            Adds a confidentiality notice. Does not restrict access.
          </p>
        </Field>
        <Field
          label="Email updates"
          hint="Receive a summary when project settings change."
        >
          <Checkbox name="emailUpdates" defaultChecked />
        </Field>
        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" variant="primary">
            Save settings
          </Button>
          <p role="status" className="text-small">
            {saved ? "Settings saved locally." : ""}
          </p>
        </div>
      </form>
    </TooltipProvider>
  );
}

export const Example: Story = {
  name: "Project settings",
  render: () => <SettingsFormExample />,
};
