import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";

const rootDirectory = process.cwd();
const cjsDeclarations = resolve(rootDirectory, "dist/index.d.cts");
const esmDeclarations = resolve(rootDirectory, "dist/index.d.ts");

if (!existsSync(esmDeclarations)) {
  if (!existsSync(cjsDeclarations)) {
    throw new Error(`Missing generated declarations: ${cjsDeclarations}`);
  }

  copyFileSync(cjsDeclarations, esmDeclarations);
}
