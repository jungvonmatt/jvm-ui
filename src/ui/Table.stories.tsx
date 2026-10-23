import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableContainer,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./Table";

const meta = {
  title: "Primitives/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const invoices = [
  { id: "INV-001", client: "Acme", status: "Paid", amount: "250.00" },
  {
    id: "INV-002",
    client: "Example studio",
    status: "Pending",
    amount: "150.00",
  },
  { id: "INV-003", client: "North", status: "Paid", amount: "350.00" },
];

export const Default: Story = {
  render: (args) => (
    <Table {...args}>
      <TableCaption>Recent invoices. Amounts in EUR.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Invoice</TableHead>
          <TableHead scope="col">Client</TableHead>
          <TableHead scope="col">Status</TableHead>
          <TableHead scope="col" className="text-right">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableHead scope="row">{invoice.id}</TableHead>
            <TableCell>{invoice.client}</TableCell>
            <TableCell>
              <Badge tone={invoice.status === "Paid" ? "accent" : undefined}>
                {invoice.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {invoice.amount}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row" colSpan={3}>
            Total
          </TableHead>
          <TableCell className="text-right tabular-nums">750.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};

export const HorizontalOverflow: Story = {
  ...Default,
  args: { className: "min-w-[40rem]" },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <TableContainer aria-label="Recent invoices">
          <Story />
        </TableContainer>
      </div>
    ),
  ],
};

export const Empty: Story = {
  render: (args) => (
    <Table {...args}>
      <TableCaption>Project invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Invoice</TableHead>
          <TableHead scope="col">Status</TableHead>
          <TableHead scope="col" className="text-right">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell
            colSpan={3}
            className="py-8 text-center text-muted-foreground"
          >
            No invoices yet.
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};
