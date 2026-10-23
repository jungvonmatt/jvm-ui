import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const fixturePath = resolve(process.cwd(), "fixtures/css-reset/app.css");

function expectToastAnimations(css: string) {
  expect(css).toContain("@keyframes jvm-toast-enter");
  expect(css).toContain("@keyframes jvm-toast-fade-out");
  expect(css).toContain("@keyframes jvm-toast-swipe-out");
  expect(css).toContain("--radix-toast-swipe-end-x");
  expect(css).toContain("--radix-toast-swipe-end-y");
  expect(css).toContain('@media (prefers-reduced-motion: reduce)');
  expect(css).toMatch(/\.toast\[data-state\],\s*\.toast\[data-swipe\]\s*\{\s*animation: none;\s*transition: none;/);
}

function expectSurfaceColors(css: string) {
  expect(css).toContain("--color-surface-soft: #f8f8f8;");
  expect(css).toContain("--color-surface-mute: #e8e8e8;");
  expect(css).toContain("--color-soft: #f0f0f0;");
}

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
      expectSurfaceColors(css);
      expect(css).toMatch(/box-sizing: border-box;/);
      expect(css).toMatch(/margin: 0;/);
      expect(css).toMatch(/padding: 0;/);
      expect(css).toMatch(/border: 0 solid;/);
      expect(css).toContain(".gap-2");
      expect(css).toContain("--radix-toast-swipe-move-x");
      expect(css).toContain("--radix-toast-swipe-move-y");
      expect(css).toContain(".max-h-dvh");
      expectToastAnimations(css);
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

  it("scans compiled components from the packed package", () => {
    const outputDirectory = mkdtempSync(
      join(tmpdir(), "jvm-ui-theme-package-"),
    );
    const packageStylesheet = join(outputDirectory, "app.css");
    const outputPath = join(outputDirectory, "theme.css");

    try {
      execFileSync("pnpm", ["build"], { stdio: "pipe" });
      const [{ filename }] = JSON.parse(
        execFileSync(
          "npm",
          ["pack", "--json", "--pack-destination", outputDirectory],
          { encoding: "utf8" },
        ),
      ) as Array<{ filename: string }>;
      const packageArchive = join(outputDirectory, filename);
      writeFileSync(
        packageStylesheet,
        '@import "./package/src/styles/theme.css";\n',
      );
      execFileSync("tar", ["-xzf", packageArchive, "-C", outputDirectory]);
      execFileSync(
        "pnpm",
        [
          "exec",
          "tailwindcss",
          "--input",
          packageStylesheet,
          "--output",
          outputPath,
        ],
        { stdio: "pipe" },
      );

      const css = readFileSync(outputPath, "utf8");
      expectSurfaceColors(css);
      expect(css).toContain(".gap-2");
      expect(css).toContain("--radix-toast-swipe-move-x");
      expect(css).toContain("--radix-toast-swipe-move-y");
      expect(css).toContain(".max-h-dvh");
      expectToastAnimations(css);
    } finally {
      rmSync(outputDirectory, { force: true, recursive: true });
    }
  });
});
