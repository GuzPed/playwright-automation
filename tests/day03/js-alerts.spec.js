import { test } from "@playwright/test";

test.describe("", () => {
  //create beforeeach to navigate to https://the-internet-5chk.onrender.com/javascript_alerts
  test.beforeEach(async ({ page }) => {
    await page.goto("https://the-internet-5chk.onrender.com/javascript_alerts");
  });

  test("regular alert", async ({ page }) => {
    //this alert will be accepted automatically
    await page.on("dialog", async (alert) => {
      console.log("Alert message: " + `${alert.message()}`);
      await alert.accept();
    });

    let clickForJsAlertButton = await page.locator(
      "//button[@onclick='jsAlert()']",
    );
    await clickForJsAlertButton.click();

    await page.waitForTimeout(1000); // wait for 1 second to see the alert before it is automatically accepted
  });

  test("confirmation alert", async ({ page }) => {
    let clickForJsConfirmButton = await page.locator(
      "//button[@onclick='jsConfirm()']",
    );

    await page.on("dialog", async (alert) => {
      console.log("Alert message: " + `${alert.message()}`);
      await alert.dismiss();
    });

    await clickForJsConfirmButton.click();

  });

  test("prompt alert", async ({ page }) => {

    let clickForJsPromptButton = await page.locator(
      "//button[@onclick='jsPrompt()']",
    );

    await page.on("dialog", async (alert) => {
      console.log("Alert message: " + `${alert.message()}`);
      await page.waitForTimeout(1000);
      await alert.accept("Guzel");
    });

    await clickForJsPromptButton.click();
    await page.waitForTimeout(1000);
  });
});
