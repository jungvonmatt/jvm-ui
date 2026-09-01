import {
  cpSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import process from "node:process";

const rootDirectory = process.cwd();
const fixtureDirectory = resolve(rootDirectory, "fixtures/next-rsc");
const temporaryDirectory = mkdtempSync(join(tmpdir(), "jvm-ui-next-rsc-"));
const consumerDirectory = join(temporaryDirectory, "consumer");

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

try {
  run("pnpm", ["build"], rootDirectory);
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
} finally {
  rmSync(temporaryDirectory, { force: true, recursive: true });
}
