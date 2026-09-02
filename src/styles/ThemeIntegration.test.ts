import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const fixturePath = resolve(process.cwd(), "fixtures/css-reset/app.css");

describe("theme consumer fixture", () => {
  it("includes the documented global reset and Carloschi font faces", () => {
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
      expect(css).toContain(".btn-primary");
      expect(css).toMatch(/url\("\.\.\/fonts\/Carloschi-Light\.woff2"\)/);
      expect(css).toMatch(/url\("\.\.\/fonts\/Carloschi-Regular\.woff2"\)/);
      expect(css).toMatch(/url\("\.\.\/fonts\/Carloschi-Book\.woff2"\)/);
      expect(css).toMatch(/url\("\.\.\/fonts\/Carloschi-SemiBold\.woff2"\)/);
      expect(css).toMatch(/url\("\.\.\/fonts\/Carloschi-Bold\.woff2"\)/);
      expect(css).toMatch(
        /url\("\.\.\/fonts\/CarloschiHeadline-Black\.woff2"\)/,
      );
    } finally {
      rmSync(outputDirectory, { force: true, recursive: true });
    }
  });
});
