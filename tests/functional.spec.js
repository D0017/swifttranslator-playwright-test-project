const { test, expect } = require("@playwright/test");
const cases = require("../test-data.json");

test.beforeEach(async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/", { waitUntil: "domcontentloaded" });
});

// ✅ Output on this site is a DIV (not a textarea)
// This finds the "Sinhala" label, goes to its parent, then grabs the next direct child div = output text.
function getSinhalaOutputLocator(page) {
  return page
    .getByText("Sinhala", { exact: true })
    .locator("..")
    .locator(":scope > div")
    .nth(1);
}

for (const tc of cases) {
  test(`${tc.id} - ${tc.name}`, async ({ page }) => {
    const inputBox = page.getByRole("textbox", { name: /Input Your Singlish Text Here/i });
    const outputBox = getSinhalaOutputLocator(page);

    await inputBox.fill(tc.input);

    // ✅ Best practice: wait for output to become non-empty (instead of fixed timeout)
    await expect(outputBox).not.toHaveText("", { timeout: 8000 });

    const actual = (await outputBox.innerText()).trim();

    expect(actual.length).toBeGreaterThan(0);

    if (tc.expected && tc.expected.trim().length > 0) {
      expect(actual).toBe(tc.expected.trim());
    }
  });
}
