import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const fixturePath = resolve(process.cwd(), "fixtures/css-reset/app.css");

describe("theme consumer fixture", () => {
  it("includes Tailwind Preflight's documented global reset", () => {
    const outputDirectory = mkdtempSync(join(tmpdir(), "jvm-ui-theme-"));
    const outputPath = join(outputDirectory, "theme.css");

    try {
      execFileSync(
        "pnpm",
        ["exec", "tailwindcss", "--input", fixturePath, "--output", outputPath],
        { stdio: "pipe" },
      );

      const css = readFileSync(outputPath, "utf8");
      expect(css).toMatch(/box-sizing: border-box;/);
      expect(css).toMatch(/margin: 0;/);
      expect(css).toMatch(/padding: 0;/);
      expect(css).toMatch(/border: 0 solid;/);
    } finally {
      rmSync(outputDirectory, { force: true, recursive: true });
    }
  });
});
