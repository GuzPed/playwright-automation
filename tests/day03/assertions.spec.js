import { test } from "@playwright/test";

import { expect } from "@playwright/test";

test.describe("test group aa", () => {
  //create beforeEach
  test.beforeEach(async ({ page }) => {
    await page.goto("https://the-internet-5chk.onrender.com/");

    await expect(page).toHaveTitle("Practice");

    expect(await page.title()).toBe("Practice");
  });

  test("verify checkboxes are checked1", async ({ page }) => {
    page.getByText("Checkboxes").click();

    let firstCheckBox = page.locator("//input[@id='box1']");
    let secondCheckBox = page.locator("//input[@id='box2']");

    await firstCheckBox.check();
    await secondCheckBox.check();

    //assertions
    await expect(firstCheckBox).toBeChecked();
    await expect(secondCheckBox).toBeChecked();

    //-------------

    expect(await firstCheckBox.isChecked()).toBeTruthy();
  });

  test("verify checkboxes are unchecked1", async ({ page }) => {
    page.getByText("Checkboxes").click();

    let firstCheckBox = page.locator("//input[@id='box1']");
    let secondCheckBox = page.locator("//input[@id='box2']");

    await firstCheckBox.uncheck();
    await secondCheckBox.uncheck();

    //assertions
    await expect(firstCheckBox).not.toBeChecked();
    await expect(secondCheckBox).not.toBeChecked();

    //-------------

    expect(await firstCheckBox.isChecked()).toBeFalsy();
  });

  test("verify text on the element1", async ({ page }) => {
    let headerElement = page.locator("span.h1y");

    await expect(headerElement).toHaveText("Test Automation Practice");
  });
});
