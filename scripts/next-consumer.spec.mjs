import { test as base, expect } from "@playwright/test";
import { URL } from "node:url";

const test = base.extend({
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("requestfailed", (request) => {
      errors.push(`${request.url()}: ${request.failure()?.errorText}`);
    });
    page.on("response", (response) => {
      if (response.status() >= 400) {
        errors.push(`${response.status()} ${response.url()}`);
      }
    });
    await use(page);
    expect(errors, "No browser, hydration, or asset-loading errors").toEqual([]);
  },
});

test("loads the packed theme, reset, typography, and bundled fonts", async ({ page }) => {
  const fontResponses = [];
  page.on("response", (response) => {
    if (response.request().resourceType() === "font") {
      fontResponses.push(response);
    }
  });
  await page.goto("/");
  await expect(page.locator("body")).toHaveCSS("margin", "0px");
  await expect(page.locator("body")).toHaveCSS("font-family", /Carloschi/);
  const heading = page.getByRole("heading", { name: "UI fixture" });
  await expect(heading).toHaveCSS("font-family", /Carloschi Headline/);
  await expect(heading).toHaveCSS("font-size", "56px");
  await expect(page.getByRole("button", { name: "Save preferences" })).toHaveCSS(
    "background-color",
    "rgb(0, 235, 115)",
  );
  await expect(page.getByRole("button", { name: "Add fixture item" })).toHaveCSS(
    "width",
    "36px",
  );

  const loadedFonts = await page.evaluate(async () => {
    const { document } = globalThis;
    const body = await document.fonts.load('400 16px "Carloschi"');
    const headline = await document.fonts.load('900 56px "Carloschi Headline"');
    await document.fonts.ready;
    return {
      body: body.length > 0 && body.every((font) => font.status === "loaded"),
      headline: headline.length > 0 && headline.every((font) => font.status === "loaded"),
    };
  });
  expect(loadedFonts).toEqual({ body: true, headline: true });
  expect(fontResponses.length).toBeGreaterThanOrEqual(2);
  for (const response of fontResponses) {
    expect(response.ok(), response.url()).toBe(true);
    expect(new URL(response.url()).pathname).toMatch(/^\/_next\/static\/media\/.*\.woff2$/);
  }
});

test("hydrates controls, validates fields, and submits only successful form values", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("switch", { name: "Enable fixture control" });
  await expect(toggle).toHaveAttribute("aria-checked", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-checked", "true");

  const form = page.getByRole("form", { name: "Preferences" });
  const submitted = page.getByLabel("Submitted values");
  expect(await form.evaluate((element) => element.checkValidity())).toBe(false);
  await page.getByRole("button", { name: "Save preferences" }).click();
  await expect(submitted).toBeEmpty();

  const email = page.getByRole("textbox", { name: "Email", exact: true });
  await email.fill("taken@example.com");
  expect(await form.locator('select[name="color"]').evaluate(
    (element) => element.validity.valueMissing,
  )).toBe(true);
  expect(await form.locator('input[name="terms"]').evaluate(
    (element) => element.validity.valueMissing,
  )).toBe(true);
  await page.getByRole("combobox", { name: "Brand color" }).click();
  await page.getByRole("option", { name: "Green", exact: true }).click();
  expect(await form.evaluate((element) => element.checkValidity())).toBe(false);
  await page.getByText("Accept terms", { exact: true }).click();
  await expect(page.getByRole("checkbox", { name: "Accept terms" })).toBeChecked();
  expect(await form.evaluate((element) => element.checkValidity())).toBe(true);
  await page.getByRole("button", { name: "Save preferences" }).click();
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(email).toHaveAccessibleDescription(
    "Used for notifications. This email is already registered.",
  );
  await expect(email).toBeFocused();
  await expect(submitted).toBeEmpty();

  await email.fill("person@example.com");
  await page.getByRole("button", { name: "Save preferences" }).click();
  await expect(submitted).toHaveText(JSON.stringify({
    email: "person@example.com",
    color: "green",
    terms: "accepted",
  }));
  await expect(email).not.toHaveAttribute("aria-invalid");
});

for (const viewport of [{ width: 375, height: 667 }, { width: 667, height: 320 }]) {
  test(`keeps styled dialogs usable at ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.evaluate(() => globalThis.document.fonts.ready);
    expect(await page.evaluate(() => {
      const { document } = globalThis;
      return document.documentElement.scrollWidth <= document.documentElement.clientWidth;
    })).toBe(true);

    const trigger = page.getByRole("button", { name: "Review guidelines" });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Project guidelines" });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveCSS("position", "fixed");
    await expect(dialog).toHaveCSS("overflow-y", "auto");
    const bounds = await dialog.boundingBox();
    expect(bounds).not.toBeNull();
    expect(bounds.x).toBeGreaterThanOrEqual(15.5);
    expect(bounds.y).toBeGreaterThanOrEqual(15.5);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(viewport.width - 15.5);
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(viewport.height - 15.5);
    expect(await dialog.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);

    await expect(page.getByRole("textbox", { name: "Guideline note" })).toBeFocused();
    await page.keyboard.press("Tab");
    const done = page.getByRole("button", { name: "Done", exact: true });
    await expect(done).toBeFocused();
    await expect(done).toBeInViewport({ ratio: 1 });
    expect(await dialog.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
    await done.click();
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();

    const deleteTrigger = page.getByRole("button", { name: "Delete project", exact: true });
    await deleteTrigger.click();
    const confirmation = page.getByRole("alertdialog", { name: "Delete this project?" });
    await expect(confirmation).toBeVisible();
    await expect(confirmation).toHaveCSS("position", "fixed");
    await expect(page.getByRole("button", { name: "Cancel", exact: true })).toBeFocused();
    await page.locator(".consumer-confirmation-overlay").click({ position: { x: 5, y: 5 } });
    await expect(confirmation).toBeVisible();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    await expect(confirmation).toBeHidden();
    await expect(deleteTrigger).toBeFocused();
  });
}
