import { test, expect } from '@playwright/test';

test('iframe test', async ({page}) => {
    await page.goto("https://the-internet-5chk.onrender.com/iframe");

    let iframe = page.frameLocator("//iframe[@id='mce_0_ifr']");

    let editorBody = iframe.locator("//body[@id='tinymce']"); 

    await page.waitForTimeout(1000);
    //await editorBody.clear();
    await editorBody.press("Control+A", "Backspace")

    await page.waitForTimeout(1000);
    await editorBody.fill("Hello, this is a test.");

    await page.waitForTimeout(1000);

    await expect(editorBody).toHaveText("Hello, this is a test.");
});