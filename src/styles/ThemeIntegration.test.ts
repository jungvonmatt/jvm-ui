import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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

function expectBrandedTheme(css: string) {
  expect(css).toContain("--color-ink: #0a342d;");
  expect(css).toContain("--color-accent: #00eb73;");
  expect(css).toContain("--color-accent-foreground: var(--color-ink);");
  expect(css).toContain("color-scheme: light dark;");
  expect(css).toContain("--color-ink: #e8f0ec;");
  expect(css).toContain("--color-canvas: #121815;");
  expect(css).toContain("--color-error-foreground: #fca5a5;");
  expect(css).toContain("@media (prefers-color-scheme: dark)");
  expect(css).toContain(':root[data-theme="light"]');
  expect(css).toContain(':root[data-theme="dark"]');
  expect(css).toContain("--color-disabled-foreground: #52615c;");
  expect(css).toContain("--color-disabled-foreground: #aab8b0;");
  expect(css).toMatch(/\.btn:disabled\s*\{[^}]*opacity:\s*1;/s);
  expect(css).toMatch(
    /\.btn-primary:disabled\s*\{[^}]*background:\s*var\(--color-surface-mute\)/s,
  );
  expect(css).toContain('--font-body: "Carloschi", system-ui, -apple-system, sans-serif;');
  expect(css).toContain("--font-weight-headline: 900;");
  expect(css).toContain("--line-height-display: 0.95;");
  expect(css).toContain("--line-height-headline: 1;");
  expect(css).toContain("--text-transform-headline: uppercase;");
}

function contrast(foreground: string, background: string) {
  const luminance = (hex: string) => {
    const channels = [1, 3, 5].map((offset) => {
      const value = parseInt(hex.slice(offset, offset + 2), 16) / 255;
      return value <= 0.04045
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  const values = [luminance(foreground), luminance(background)];
  return (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
}

function expectWhitelabelTheme(css: string) {
  expect(css).not.toMatch(/Carloschi|@font-face|#0a342d|#00eb73|#00cf65|rgba\(10, 52, 45,/);
  expect(css).toContain("--font-body: system-ui, -apple-system, sans-serif;");
  expect(css).toContain("--font-headline: system-ui, -apple-system, sans-serif;");
  expect(css).toContain("--font-weight-headline: 700;");
  expect(css).toContain("--line-height-display: 1.1;");
  expect(css).toContain("--line-height-headline: 1.2;");
  expect(css).toContain("--text-transform-headline: none;");
  expect(css).toContain("font-weight: var(--font-weight-headline);");
  expect(css).toContain("text-transform: var(--text-transform-headline);");
  expect(css).toContain("--color-accent: #2563eb;");
  expect(css).toContain("--color-accent-strong: #1d4ed8;");
  expect(css).toContain("--color-accent-foreground: #ffffff;");
  expect(css).toContain("color: var(--color-accent-foreground);");
  expect(css).toContain(".text-accent-foreground");
  expect(css).toContain(".bg-accent-foreground");

  const token = (name: string) => {
    const match = css.match(new RegExp(`--color-${name}: (#[0-9a-f]{6});`));
    if (!match) throw new Error(`Missing color token: ${name}`);
    return match[1];
  };
  for (const surface of ["canvas", "surface-soft"]) {
    expect(contrast(token("ink"), token(surface))).toBeGreaterThanOrEqual(4.5);
  }
  for (const surface of ["accent", "accent-strong"]) {
    expect(contrast(token("accent-foreground"), token(surface))).toBeGreaterThanOrEqual(4.5);
  }
  for (const surface of ["canvas", "surface-soft"]) {
    expect(contrast(token("focus"), token(surface))).toBeGreaterThanOrEqual(3);
  }
  expect(contrast(token("canvas"), token("accent"))).toBeGreaterThanOrEqual(3);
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
      expectBrandedTheme(css);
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

  it("compiles the whitelabel theme without brand fonts or colors", () => {
    const outputDirectory = mkdtempSync(join(tmpdir(), "jvm-ui-whitelabel-"));
    const outputPath = join(outputDirectory, "theme.css");

    try {
      execFileSync(
        "pnpm",
        [
          "exec", "tailwindcss",
          "--input", resolve(process.cwd(), "fixtures/css-reset/whitelabel.css"),
          "--output", outputPath,
        ],
        { stdio: "pipe" },
      );
      const css = readFileSync(outputPath, "utf8");
      expectWhitelabelTheme(css);
      expectSurfaceColors(css);
      expectToastAnimations(css);
      expect(css).toContain("box-sizing: border-box;");
      expect(css).toContain(".btn-primary");
      expect(css).toContain(".gap-2");
    } finally {
      rmSync(outputDirectory, { force: true, recursive: true });
    }
  });

  it("scans compiled components through both public CSS exports from the packed package", () => {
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
      const packageDirectory = join(outputDirectory, "node_modules/@jungvonmatt/ui");
      mkdirSync(packageDirectory, { recursive: true });
      execFileSync("tar", [
        "-xzf", packageArchive, "-C", packageDirectory, "--strip-components=1",
      ]);

      for (const entrypoint of ["theme", "whitelabel"]) {
        writeFileSync(packageStylesheet, `@import "@jungvonmatt/ui/${entrypoint}.css";\n`);
        execFileSync(
          "pnpm",
          [
            "exec", "tailwindcss",
            "--input", packageStylesheet,
            "--output", outputPath,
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
        if (entrypoint === "theme") expectBrandedTheme(css);
        else expectWhitelabelTheme(css);
      }
    } finally {
      rmSync(outputDirectory, { force: true, recursive: true });
    }
  });
});
