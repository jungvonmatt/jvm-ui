import { Badge, Button, Card, IconButton, Logo } from "@jungvonmatt/ui";
import { InteractiveControls } from "./interactive-controls";

export default function Page() {
  return (
    <main>
      <Card>
        <Logo aria-label="Jung von Matt" />
        <Badge>RSC consumer fixture</Badge>
        <Button>Save</Button>
        <IconButton aria-label="Open fixture" />
      </Card>
      <InteractiveControls initialChecked={false} />
    </main>
  );
}
