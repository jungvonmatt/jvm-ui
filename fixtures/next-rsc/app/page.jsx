import { Badge, Button, Card, Logo } from "@jungvonmatt/ui";
import { InteractiveControls } from "./interactive-controls";

export default function Page() {
  return (
    <main>
      <Card>
        <Logo aria-label="Jung von Matt" />
        <Badge>RSC consumer fixture</Badge>
        <Button>Save</Button>
      </Card>
      <InteractiveControls initialChecked={false} />
    </main>
  );
}
