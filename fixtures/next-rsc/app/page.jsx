import {
  Badge, Button, Card, IconButton, Logo,
  TableContainer, Table, TableCaption, TableHeader, TableBody,
  TableRow, TableHead, TableCell,
} from "@jungvonmatt/ui";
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
      <TableContainer aria-label="Invoice details" className="max-w-xs">
        <Table className="min-w-[40rem]">
          <TableCaption>Recent invoices</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Invoice</TableHead>
              <TableHead scope="col" className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableHead scope="row">INV-001</TableHead>
              <TableCell className="text-right">250.00</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <InteractiveControls initialChecked={false} />
    </main>
  );
}
