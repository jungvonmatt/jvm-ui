import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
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
} from "./index";

function InvoiceTable() {
  return (
    <Table>
      <TableCaption>Recent invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Invoice</TableHead>
          <TableHead scope="col">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">INV-001</TableHead>
          <TableCell>250.00</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row">Total</TableHead>
          <TableCell>250.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

describe("Table", () => {
  it("preserves native table semantics and header associations", () => {
    render(<InvoiceTable />);

    expect(screen.getByRole("table", { name: "Recent invoices" }).tagName).toBe("TABLE");
    expect(screen.getAllByRole("rowgroup").map((element) => element.tagName))
      .toEqual(["THEAD", "TBODY", "TFOOT"]);
    expect(screen.getAllByRole("row")).toHaveLength(3);
    expect(screen.getByRole("columnheader", { name: "Invoice" }))
      .toHaveAttribute("scope", "col");
    expect(screen.getByRole("rowheader", { name: "INV-001" }))
      .toHaveAttribute("scope", "row");
    expect(screen.getAllByRole("cell")).toHaveLength(2);
  });

  it("forwards refs, native props, and class overrides for every element", () => {
    const containerRef = createRef<HTMLDivElement>();
    const tableRef = createRef<HTMLTableElement>();
    const captionRef = createRef<HTMLTableCaptionElement>();
    const headerRef = createRef<HTMLTableSectionElement>();
    const bodyRef = createRef<HTMLTableSectionElement>();
    const footerRef = createRef<HTMLTableSectionElement>();
    const rowRef = createRef<HTMLTableRowElement>();
    const headRef = createRef<HTMLTableCellElement>();
    const cellRef = createRef<HTMLTableCellElement>();

    render(
      <TableContainer ref={containerRef} aria-label="Invoices" className="custom-container" id="invoices">
        <Table ref={tableRef} className="custom-table" aria-describedby="caption">
          <TableCaption ref={captionRef} className="custom-caption" id="caption">Invoices</TableCaption>
          <TableHeader ref={headerRef} className="custom-header" data-section="header">
            <TableRow>
              <TableHead ref={headRef} className="text-right" scope="col" colSpan={2}>Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody ref={bodyRef} className="custom-body" data-section="body">
            <TableRow ref={rowRef} className="custom-row" data-invoice="001">
              <TableCell ref={cellRef} className="px-6" colSpan={2}>Paid</TableCell>
            </TableRow>
          </TableBody>
          <TableFooter ref={footerRef} className="custom-footer" data-section="footer">
            <TableRow><TableCell colSpan={2}>End</TableCell></TableRow>
          </TableFooter>
        </Table>
      </TableContainer>,
    );

    for (const [ref, tag, className, attribute, value] of [
      [containerRef, "DIV", "custom-container", "id", "invoices"],
      [tableRef, "TABLE", "custom-table", "aria-describedby", "caption"],
      [captionRef, "CAPTION", "custom-caption", "id", "caption"],
      [headerRef, "THEAD", "custom-header", "data-section", "header"],
      [bodyRef, "TBODY", "custom-body", "data-section", "body"],
      [footerRef, "TFOOT", "custom-footer", "data-section", "footer"],
      [rowRef, "TR", "custom-row", "data-invoice", "001"],
      [headRef, "TH", "text-right", "colspan", "2"],
      [cellRef, "TD", "px-6", "colspan", "2"],
    ] as const) {
      expect(ref.current?.tagName).toBe(tag);
      expect(ref.current).toHaveClass(className);
      expect(ref.current).toHaveAttribute(attribute, value);
    }
    expect(headRef.current).not.toHaveClass("text-left");
    expect(cellRef.current).not.toHaveClass("px-4");
  });

  it("provides an optional named, keyboard-focusable scroll container", async () => {
    const user = userEvent.setup();
    render(
      <TableContainer aria-label="Invoice details">
        <InvoiceTable />
      </TableContainer>,
    );

    const region = screen.getByRole("region", { name: "Invoice details" });
    expect(region).toHaveClass("max-w-full", "overflow-x-auto");
    await user.tab();
    expect(region).toHaveFocus();
  });

  it("does not add a wrapper or tab stop to a standalone table", () => {
    const { container } = render(<InvoiceTable />);
    expect(container.firstElementChild).toBe(screen.getByRole("table"));
    expect(screen.getByRole("table")).not.toHaveAttribute("tabindex");
  });

  it("has no detectable accessibility violations", async () => {
    const { container } = render(
      <TableContainer aria-label="Invoice details">
        <InvoiceTable />
      </TableContainer>,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});
