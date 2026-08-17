import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom"],
  // Most primitives are client components; mark the whole bundle so Next RSC
  // consumers import it correctly. Revisit with per-file directives if pure
  // server-safe primitives need to stay server-renderable.
  banner: { js: '"use client";' },
});
