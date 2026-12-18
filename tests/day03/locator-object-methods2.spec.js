import { test } from "@playwright/test";

test.describe("test group", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://the-internet-5chk.onrender.com/");
  });

  test("innerText", async ({ page }) => {
    let headerElement = page.locator("span.h1y");

    let actualText = await headerElement.innerText();

    console.log(actualText);
  });

  test("inputValue() : it works only with <input>, <textarea>, <select> retrieves input value", async ({
    page,
  }) => {
    let inputLinks = page.getByText("Inputs");
    await inputLinks.click();
    await page.waitForTimeout(1000);

    let inputBox = page.locator("//input[@type='number']");
    await page.waitForTimeout(1000);

    await inputBox.fill("123");

    await page.waitForTimeout(1000);

    let inputValue = await inputBox.inputValue();

    console.log(inputValue);
  });

  test("getAttribute", async ({ page }) => {
    let abTestingLink = page.locator("text = 'A/B Testing'");
    let hrefValue = await abTestingLink.getAttribute("href");
    console.log(hrefValue);
  });
});
