import {test} from '@playwright/test';

test.describe("Practice Cydeo", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("https://the-internet-5chk.onrender.com/");
    });

    test.afterEach(async ({ page }) => {
        await page.waitForTimeout(2000);
    });

    test("title", async ({ page }) => {
        console.log(await page.title());
    });

    test("url", async ({ page }) => {
        console.log(page.url());
    });


});