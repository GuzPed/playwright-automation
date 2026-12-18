import { test } from "@playwright/test";

test("google test", async ({ page }) => {
    // navigate to the page google
    await page.goto("https://www.google.com");

    //pause for 3 seconds
    await page.waitForTimeout(3000);

});
