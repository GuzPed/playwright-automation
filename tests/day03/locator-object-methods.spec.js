import { test } from "@playwright/test";

test.describe("test group", () => {
  //create beforeEach that navigates to this page https://the-internet-5chk.onrender.com/
  test.beforeEach(async ({ page }) => {
    await page.goto("https://the-internet-5chk.onrender.com/");
  });

  test("check", async ({ page }) => {
    //let checkboxLink = page.locator("//a[@href='/checkboxes']");
    let checkboxLink = page.getByText("Checkboxes");

    await checkboxLink.click();


    let checkbox1 = page.locator("//input[@id='box1']");

    await checkbox1.check();

  });

  test("uncheck the checkbutton", async ({ page }) => {
    let checkboxLink = page.getByText("Checkboxes");

    await checkboxLink.click();

    let checkbox1 = page.locator("//input[@id='box2']");

    await checkbox1.uncheck();

  });

  test("SelectOptions", async ({ page }) => {
    let dropdowm = await page.getByText("Dropdown");

    await dropdowm.click();

    let dropdownSimpl = page.locator("#dropdown");
    //await dropdownSimpl.selectOption("1");

    //await dropdownSimpl.selectOption({label: "Option 1"});

    await dropdownSimpl.selectOption({ index: 1 });

  });
});
