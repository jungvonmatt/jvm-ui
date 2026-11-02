import { test as base, expect } from "@playwright/test";
import { URL } from "node:url";

const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    const errors = [];
    const responses = new WeakMap();
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("requestfailed", (request) => {
      const response = responses.get(request);
      const url = new URL(request.url());
      // Next.js may leave rendered RSC streams open and cancel them on navigation.
      if (
        request.failure()?.errorText === "net::ERR_ABORTED" &&
        request.method() === "GET" &&
        request.headers()["rsc"] === "1" &&
        url.searchParams.has("_rsc") &&
        url.origin === new URL(page.url()).origin &&
        response?.status() === 200
      ) {
        testInfo.annotations.push({
          type: "cancelled-rsc-stream",
          description: request.url(),
        });
        return;
      }
      errors.push(`${request.url()}: ${request.failure()?.errorText}`);
    });
    page.on("response", (response) => {
      responses.set(response.request(), response);
      if (response.status() >= 400) {
        errors.push(`${response.status()} ${response.url()}`);
      }
    });
    await use(page);
    expect(errors, "No browser, hydration, or asset-loading errors").toEqual(
      [],
    );
  },
});

test("renders a server-compatible table with styled, keyboard-scrollable overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const table = page.getByRole("table", { name: "Recent invoices" });
  await expect(table).toBeVisible();
  await expect(table).toHaveCSS("font-size", "14px");
  await expect(table).toHaveCSS("border-collapse", "collapse");
  await expect(table.locator("thead")).toHaveCSS(
    "background-color",
    "rgb(248, 248, 248)",
  );
  await expect(table.getByRole("columnheader", { name: "Amount" })).toHaveCSS(
    "text-align",
    "right",
  );
  await expect(
    table.getByRole("rowheader", { name: "INV-001" }),
  ).toHaveAttribute("scope", "row");
  const region = page.getByRole("region", { name: "Invoice details" });
  expect(
    await region.evaluate(
      (element) => element.scrollWidth > element.clientWidth,
    ),
  ).toBe(true);
  await region.focus();
  await expect(region).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(() => region.evaluate((element) => element.scrollLeft))
    .toBeGreaterThan(0);
  expect(
    await page.evaluate(() => {
      const { document } = globalThis;
      return (
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth
      );
    }),
  ).toBe(true);
});

test("loads the packed theme, reset, typography, and bundled fonts", async ({
  page,
}) => {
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
  await expect(heading).toHaveCSS("font-family", /^"?Carloschi"?,/);
  await expect(heading).toHaveCSS("font-size", "56px");
  await expect(
    page.getByRole("button", { name: "Save preferences" }),
  ).toHaveCSS("background-color", "rgb(0, 235, 115)");
  await expect(
    page.getByRole("button", { name: "Add fixture item" }),
  ).toHaveCSS("width", "36px");

  const loadedFonts = await page.evaluate(async () => {
    const { document } = globalThis;
    const body = await document.fonts.load('400 16px "Carloschi"');
    const headline = await document.fonts.load('900 56px "Carloschi Headline"');
    await document.fonts.ready;
    return {
      body: body.length > 0 && body.every((font) => font.status === "loaded"),
      headline:
        headline.length > 0 &&
        headline.every((font) => font.status === "loaded"),
    };
  });
  expect(loadedFonts).toEqual({ body: true, headline: true });
  expect(fontResponses.length).toBeGreaterThanOrEqual(2);
  for (const response of fontResponses) {
    expect(response.ok(), response.url()).toBe(true);
    expect(new URL(response.url()).pathname).toMatch(
      /^\/_next\/static\/media\/.*\.woff2$/,
    );
  }
});

test("hydrates controls, validates fields, and submits only successful form values", async ({
  page,
}) => {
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
  expect(
    await form
      .locator('select[name="color"]')
      .evaluate((element) => element.validity.valueMissing),
  ).toBe(true);
  expect(
    await form
      .locator('input[name="terms"]')
      .evaluate((element) => element.validity.valueMissing),
  ).toBe(true);
  await page.getByRole("combobox", { name: "Brand color" }).click();
  await page.getByRole("option", { name: "Green", exact: true }).click();
  expect(await form.evaluate((element) => element.checkValidity())).toBe(false);
  await page.getByText("Accept terms", { exact: true }).click();
  await expect(
    page.getByRole("checkbox", { name: "Accept terms" }),
  ).toBeChecked();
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
  await expect(submitted).toHaveText(
    JSON.stringify({
      email: "person@example.com",
      color: "green",
      terms: "accepted",
    }),
  );
  await expect(email).not.toHaveAttribute("aria-invalid");
});

test("composes a server header with hydrated navigation and account controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/dashboard/settings");
  await page.evaluate(() => globalThis.document.fonts.ready);

  const header = page.getByRole("banner");
  const brand = header.getByRole("link", { name: "Jung von Matt — Offers" });
  const navigation = header.getByRole("navigation", {
    name: "Main navigation",
  });
  const dashboard = navigation.getByRole("link", { name: "Dashboard" });
  const ui = navigation.getByRole("link", { name: "UI", exact: true });
  const account = header.getByRole("button", { name: "Account menu" });
  await expect(header).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(header).toHaveCSS("border-bottom-width", "1px");
  await expect(header).toHaveCSS("height", "65px");
  await expect(brand).toHaveAttribute("href", "/");
  await expect(brand.locator("svg")).toHaveCSS("height", "20px");
  await expect(dashboard).toHaveAttribute("aria-current", "page");
  await expect(dashboard).toHaveCSS("text-decoration-line", "underline");
  await expect(ui).not.toHaveAttribute("aria-current");
  await expect(ui).toHaveCSS("opacity", "0.7");

  const brandBounds = await brand.boundingBox();
  const navigationBounds = await navigation.boundingBox();
  const accountBounds = await account.boundingBox();
  expect(navigationBounds.x).toBeGreaterThanOrEqual(
    brandBounds.x + brandBounds.width,
  );
  expect(navigationBounds.x + navigationBounds.width).toBeLessThanOrEqual(
    accountBounds.x,
  );
  expect(navigationBounds.y).toBe(accountBounds.y);

  await account.click();
  await page.getByRole("menuitem", { name: "Sign out" }).click();
  const status = page.getByRole("status", { name: "Account action" });
  await expect(status).toHaveText("Signed out");
  await expect(page.getByRole("menu")).toBeHidden();
  await expect(account).toBeFocused();

  await ui.click();
  await expect(page).toHaveURL(/\/ui$/);
  await expect(
    page.getByRole("heading", { name: "ui", exact: true }),
  ).toBeVisible();
  await expect(ui).toHaveAttribute("aria-current", "page");
  await expect(dashboard).not.toHaveAttribute("aria-current");
  await expect(status).toHaveText("Signed out");

  await account.click();
  await page.getByRole("menuitem", { name: "Profile" }).click();
  await expect(page).toHaveURL(/\/profile$/);
  await expect(
    page.getByRole("heading", { name: "profile", exact: true }),
  ).toBeVisible();
  await expect(status).toHaveText("Signed out");
  await brand.click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { name: "UI fixture" })).toBeVisible();
  await expect(status).toHaveText("Signed out");
});

for (const viewport of [
  { width: 320, height: 480 },
  { width: 667, height: 240 },
]) {
  test(`keeps the assembled header usable at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/dashboard/settings");
    await page.evaluate(() => globalThis.document.fonts.ready);
    expect(
      await page.evaluate(() => {
        const { document } = globalThis;
        return (
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth
        );
      }),
    ).toBe(true);

    const header = page.getByRole("banner");
    const brand = header.getByRole("link", { name: "Jung von Matt — Offers" });
    const navigation = header.getByRole("navigation", {
      name: "Main navigation",
    });
    const account = header.getByRole("button", { name: "Account menu" });
    await expect(account).toHaveCSS("width", "44px");
    await expect(account).toHaveCSS("height", "44px");
    const navigationBounds = await navigation.boundingBox();
    const accountBounds = await account.boundingBox();
    const brandBounds = await brand.boundingBox();
    expect(brandBounds.y).toBe(accountBounds.y);
    if (viewport.width < 640) {
      expect(navigationBounds.y).toBeGreaterThanOrEqual(
        accountBounds.y + accountBounds.height,
      );
      expect(navigationBounds.width).toBe(viewport.width - 32);
    } else {
      expect(navigationBounds.y).toBe(accountBounds.y);
    }

    await brand.focus();
    await expect(brand).toHaveCSS("outline-width", "2px");
    await page.keyboard.press("Tab");
    await expect(
      navigation.getByRole("link", { name: "Dashboard" }),
    ).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(
      navigation.getByRole("link", { name: "UI", exact: true }),
    ).toBeFocused();
    await page.keyboard.press("Tab");
    const switcher = header.getByRole("button", { name: "Switch apps" });
    await expect(switcher).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(account).toBeFocused();
    await page.keyboard.press("ArrowDown");
    const menu = page.getByRole("menu", { name: "Account menu" });
    await expect(page.getByRole("menuitem", { name: "Profile" })).toBeFocused();
    await expect(
      menu.getByText("Alexandra Morgan-Smith with a longer display name", {
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      menu.getByText(
        "alexandra.morgan-smith-with-a-long-email-address@example.com",
        { exact: true },
      ),
    ).toBeVisible();
    const bounds = await menu.boundingBox();
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.y).toBeGreaterThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(viewport.width);
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(viewport.height);
    expect(
      await menu.evaluate(
        (element) => element.scrollWidth <= element.clientWidth,
      ),
    ).toBe(true);
    await expect(menu).toHaveCSS("overflow-y", "auto");
    if (viewport.height <= 240) {
      expect(
        await menu.evaluate(
          (element) => element.scrollHeight > element.clientHeight,
        ),
      ).toBe(true);
    }
    await page.keyboard.press("End");
    await expect(
      page.getByRole("menuitem", { name: "Sign out" }),
    ).toBeFocused();
    await expect(
      page.getByRole("menuitem", { name: "Sign out" }),
    ).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(account).toBeFocused();
  });
}

for (const viewport of [
  { width: 1280, height: 800 },
  { width: 320, height: 480 },
  { width: 667, height: 240 },
]) {
  test(`opens the server-configured app switcher at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Switch apps" });
    await trigger.focus();
    await page.keyboard.press("ArrowDown");
    const menu = page.getByRole("menu", { name: "Switch apps" });
    await expect(menu).toBeVisible();
    await expect(menu).toHaveCSS("display", "grid");
    await expect(menu).toHaveCSS("overflow-y", "auto");
    await expect(menu).toHaveClass(/shadow-none/);
    const first = menu.getByRole("menuitem", { name: "UI Opens in a new tab", exact: true });
    await expect(first).toBeFocused();
    const columns = await menu.evaluate((element) =>
      globalThis.getComputedStyle(element).gridTemplateColumns.split(" ").length,
    );
    expect(columns).toBe(3);
    const bounds = await menu.boundingBox();
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.y).toBeGreaterThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(viewport.width);
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(viewport.height);
    expect(await menu.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    await page.keyboard.press("End");
    await expect(menu.getByRole("menuitem").last()).toBeFocused();
    await expect(menu.getByRole("menuitem").last()).toBeInViewport({ ratio: 1 });
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(first).toHaveAttribute("target", "_blank");
    await expect(first).toHaveAttribute("rel", "noopener noreferrer");
    const popupPromise = page.waitForEvent("popup");
    await first.click();
    const popup = await popupPromise;
    await expect(popup).toHaveURL(/\/ui$/);
    expect(await popup.evaluate(() => globalThis.opener)).toBeNull();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/\/$/);
    await popup.close();
  });
}

for (const viewport of [
  { width: 375, height: 667 },
  { width: 667, height: 320 },
]) {
  test(`keeps styled dialogs usable at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.evaluate(() => globalThis.document.fonts.ready);
    expect(
      await page.evaluate(() => {
        const { document } = globalThis;
        return (
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth
        );
      }),
    ).toBe(true);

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
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(
      viewport.height - 15.5,
    );
    expect(
      await dialog.evaluate(
        (element) => element.scrollHeight > element.clientHeight,
      ),
    ).toBe(true);

    await expect(
      page.getByRole("textbox", { name: "Guideline note" }),
    ).toBeFocused();
    await page.keyboard.press("Tab");
    const done = page.getByRole("button", { name: "Done", exact: true });
    await expect(done).toBeFocused();
    await expect(done).toBeInViewport({ ratio: 1 });
    expect(
      await dialog.evaluate((element) => element.scrollTop),
    ).toBeGreaterThan(0);
    await done.click();
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();

    const deleteTrigger = page.getByRole("button", {
      name: "Delete project",
      exact: true,
    });
    await deleteTrigger.click();
    const confirmation = page.getByRole("alertdialog", {
      name: "Delete this project?",
    });
    await expect(confirmation).toBeVisible();
    await expect(confirmation).toHaveCSS("position", "fixed");
    await expect(
      page.getByRole("button", { name: "Cancel", exact: true }),
    ).toBeFocused();
    await page
      .locator(".consumer-confirmation-overlay")
      .click({ position: { x: 5, y: 5 } });
    await expect(confirmation).toBeVisible();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    await expect(confirmation).toBeHidden();
    await expect(deleteTrigger).toBeFocused();
  });
}
