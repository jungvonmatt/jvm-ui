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
import { createServer } from "node:net";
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

function run(command, arguments_, cwd, env = process.env) {
  const result = spawnSync(command, arguments_, {
    cwd,
    stdio: "inherit",
    env,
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

  for (const component of [
    "Badge",
    "Button",
    "Card",
    "Header",
    "IconButton",
    "Logo",
    "Table",
  ]) {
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
    "AppSwitcher",
    "Avatar",
    "Field",
    "Input",
    "Textarea",
    "Select",
    "ColorField",
    "Combobox",
    "Command",
    "Checkbox",
    "RadioGroup",
    "Toggle",
    "ToggleGroup",
    "DropdownMenu",
    "Dialog",
    "AlertDialog",
    "SelectableCard",
    "Navigation",
    "UserMenu",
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
  for (const component of [
    "AppSwitcher",
    "Avatar",
    "Badge",
    "Button",
    "Card",
    "Combobox",
    "Command",
    "Header",
    "Logo",
    "Navigation",
    "Select",
    "RadioGroup",
    "RadioGroupItem",
    "Table",
    "TableContainer",
    "TableHeader",
    "TableBody",
    "TableFooter",
    "TableRow",
    "TableHead",
    "TableCell",
    "TableCaption",
    "UserMenu",
  ]) {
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
    clientModules.some((module) => module.endsWith("/app/header-controls.jsx")),
    "The header controls must be emitted as a client reference",
  );
  assert.ok(
    clientModules.every(
      (module) => !module.endsWith("/@jungvonmatt/ui/dist/ui/Header.js"),
    ),
    "The server-rendered Header must not be emitted as a client reference",
  );
  assert.ok(
    clientModules.every(
      (module) => !module.endsWith("/@jungvonmatt/ui/dist/index.js"),
    ),
    "Static root exports must not emit the package root as a client reference",
  );
}

async function reservePort() {
  const server = createServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  return address.port;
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

  const consumerEnvironment = {
    ...process.env,
    NEXT_TELEMETRY_DISABLED: "1",
  };
  run(
    "pnpm",
    ["install", "--no-frozen-lockfile"],
    consumerDirectory,
    consumerEnvironment,
  );
  run("pnpm", ["build"], consumerDirectory, consumerEnvironment);
  assertClientReferences();
  const port = await reservePort();
  run(
    "pnpm",
    [
      "exec",
      "playwright",
      "test",
      "--config",
      "scripts/playwright-consumer.config.mjs",
    ],
    rootDirectory,
    {
      ...consumerEnvironment,
      JVM_UI_CONSUMER_DIRECTORY: consumerDirectory,
      JVM_UI_CONSUMER_PORT: String(port),
    },
  );
} finally {
  rmSync(temporaryDirectory, { force: true, recursive: true });
}
