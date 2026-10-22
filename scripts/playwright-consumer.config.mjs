import assert from "node:assert/strict";
import process from "node:process";
import { defineConfig } from "@playwright/test";

const consumerDirectory = process.env.JVM_UI_CONSUMER_DIRECTORY;
assert.ok(consumerDirectory, "Run the packed consumer checks with pnpm test:rsc");

const port = Number(process.env.JVM_UI_CONSUMER_PORT);
assert.ok(Number.isInteger(port) && port > 0 && port <= 65535, "Expected a consumer server port");

export default defineConfig({
  testDir: ".",
  testMatch: "next-consumer.spec.mjs",
  outputDir: "../test-results/consumer",
  reporter: "list",
  workers: 1,
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    browserName: "chromium",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  webServer: {
    command: `node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port ${port}`,
    cwd: consumerDirectory,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
    gracefulShutdown: { signal: "SIGTERM", timeout: 5_000 },
  },
});
