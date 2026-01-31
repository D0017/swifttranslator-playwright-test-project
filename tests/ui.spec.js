const { test, expect } = require("@playwright/test");

test("Pos_UI_0001 - Output updates in real-time while typing", async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: "domcontentloaded" });

  const input = page.locator("textarea").first();

  await input.type("mama gedhara yanavaa", { delay: 120 });

  await page.waitForTimeout(1200);

  const textareas = await page.locator("textarea").all();
  const output = await textareas[textareas.length - 1].inputValue();

  expect(output.trim().length).toBeGreaterThan(0);
});
