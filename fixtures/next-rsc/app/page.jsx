import { Badge, Button, Card, IconButton, Logo } from "@jungvonmatt/ui";
import { InteractiveControls } from "./interactive-controls";

export default function Page() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-4">
      <Card className="space-y-4">
        <Logo aria-label="Jung von Matt" />
        <h1 className="text-display">UI fixture</h1>
        <Badge>RSC consumer fixture</Badge>
        <div className="flex flex-wrap gap-2">
          <Button>Server-compatible button</Button>
          <IconButton aria-label="Add fixture item">
            <span aria-hidden>+</span>
          </IconButton>
        </div>
      </Card>
      <InteractiveControls initialChecked={false} />
    </main>
  );
}
