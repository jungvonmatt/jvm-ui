import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";

const rootDirectory = process.cwd();

copyFileSync(
  resolve(rootDirectory, "dist/index.d.cts"),
  resolve(rootDirectory, "dist/index.d.ts"),
);
