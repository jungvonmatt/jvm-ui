import {
  cpSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import process from "node:process";
import { runInNewContext } from "node:vm";

const rootDirectory = process.cwd();
const fixtureDirectory = resolve(rootDirectory, "fixtures/next-rsc");
const temporaryDirectory = mkdtempSync(join(tmpdir(), "jvm-ui-next-rsc-"));
const consumerDirectory = join(temporaryDirectory, "consumer");
const useClientDirective =
  /^(?:\s|\/\/[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)*["']use client["'];?/;

function run(command, arguments_, cwd) {
  const result = spawnSync(command, arguments_, {
    cwd,
    stdio: "inherit",
  });

  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
    throw new Error(`${command} ${arguments_.join(" ")} failed`);
  }
}

function hasUseClientDirective(module) {
  return useClientDirective.test(module);
}

async function assertRscBoundaries() {
  const rootModule = readFileSync(join(rootDirectory, "dist/index.js"), "utf8");

  assert.ok(
    !hasUseClientDirective(rootModule),
    "The package root must not be a client boundary",
  );

  for (const component of ["Badge", "Button", "Card", "IconButton", "Logo"]) {
    const module = readFileSync(
      join(rootDirectory, "dist/ui", `${component}.js`),
      "utf8",
    );
    assert.ok(
      !hasUseClientDirective(module),
      `${component} must remain server-compatible`,
    );
  }

  for (const component of [
    "Field",
    "Input",
    "Textarea",
    "Select",
    "ColorField",
    "Checkbox",
    "Toggle",
    "ToggleGroup",
    "DropdownMenu",
    "SelectableCard",
  ]) {
    const module = readFileSync(
      join(rootDirectory, "dist/ui", `${component}.js`),
      "utf8",
    );
    assert.ok(
      hasUseClientDirective(module),
      `${component} must retain its client boundary`,
    );
  }

  const esmExports = await import(join(rootDirectory, "dist/index.js"));
  const cjsExports = createRequire(import.meta.url)(
    join(rootDirectory, "dist/index.cjs"),
  );
  for (const component of ["Badge", "Button", "Card", "Logo", "Select"]) {
    assert.ok(component in esmExports, `${component} must resolve from ESM`);
    assert.ok(
      component in cjsExports,
      `${component} must resolve from CommonJS`,
    );
  }
}

function assertClientReferences() {
  const manifestSource = readFileSync(
    join(
      consumerDirectory,
      ".next/server/app/page_client-reference-manifest.js",
    ),
    "utf8",
  );
  const context = { globalThis: {} };
  runInNewContext(manifestSource, context);
  assert.ok(
    context.globalThis.__RSC_MANIFEST,
    "Expected Next to populate globalThis.__RSC_MANIFEST",
  );
  const manifest = context.globalThis.__RSC_MANIFEST["/page"];
  assert.ok(
    manifest?.clientModules,
    "Expected /page client reference manifest to include clientModules",
  );
  const clientModules = Object.keys(manifest.clientModules);

  assert.ok(
    clientModules.some((module) =>
      module.endsWith("/app/interactive-controls.jsx"),
    ),
    "The interactive fixture must be emitted as a client reference",
  );
  assert.ok(
    clientModules.every(
      (module) => !module.endsWith("/@jungvonmatt/ui/dist/index.js"),
    ),
    "Static root exports must not emit the package root as a client reference",
  );
}

try {
  run("pnpm", ["build"], rootDirectory);
  await assertRscBoundaries();
  run(
    "pnpm",
    ["pack", "--pack-destination", temporaryDirectory],
    rootDirectory,
  );

  const packageArchive = readdirSync(temporaryDirectory).find((file) =>
    file.endsWith(".tgz"),
  );

  if (!packageArchive) {
    throw new Error("pnpm pack did not create a package archive");
  }

  cpSync(fixtureDirectory, consumerDirectory, { recursive: true });
  const packageJsonPath = join(consumerDirectory, "package.json");
  const packageJson = readFileSync(packageJsonPath, "utf8").replace(
    "PACKAGE_TARBALL",
    join(temporaryDirectory, packageArchive),
  );
  writeFileSync(packageJsonPath, packageJson);

  run("pnpm", ["install", "--no-frozen-lockfile"], consumerDirectory);
  run("pnpm", ["build"], consumerDirectory);
  assertClientReferences();
  writeFileSync(
    join(consumerDirectory, "verify-hydration.mjs"),
    `import assert from "node:assert/strict";
import { Window } from ${JSON.stringify(
      resolve(rootDirectory, "node_modules/happy-dom/lib/index.js"),
    )};
import { act, createElement } from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { Toggle } from "@jungvonmatt/ui";

const window = new Window();
Object.defineProperties(globalThis, {
  window: { configurable: true, value: window },
  document: { configurable: true, value: window.document },
  navigator: { configurable: true, value: window.navigator },
  HTMLElement: { configurable: true, value: window.HTMLElement },
  Node: { configurable: true, value: window.Node },
  MouseEvent: { configurable: true, value: window.MouseEvent },
  IS_REACT_ACT_ENVIRONMENT: { configurable: true, value: true },
});

let checked = false;
const props = {
  "aria-label": "Enable fixture control",
  checked,
  onCheckedChange: (value) => {
    checked = value;
  },
};
const container = document.createElement("div");
container.innerHTML = renderToString(createElement(Toggle, props));
document.body.append(container);

await act(async () => {
  hydrateRoot(container, createElement(Toggle, props));
});
const toggleButton = container.querySelector("button");
assert.ok(toggleButton, "The packed client component must render a button");
await act(async () => {
  toggleButton.dispatchEvent(new MouseEvent("click", { bubbles: true }));
});
assert.equal(checked, true, "The packed client component must work after hydration");
`,
  );
  run("node", ["verify-hydration.mjs"], consumerDirectory);
} finally {
  rmSync(temporaryDirectory, { force: true, recursive: true });
}
