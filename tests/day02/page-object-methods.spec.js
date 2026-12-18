import { test } from "@playwright/test";

test("getting the title of the page", async ({ page }) => {
  // navigate to the page https://the-internet-5chk.onrender.com/
  await page.goto("https://the-internet-5chk.onrender.com/");
  // get the title of the page
  let title = await page.title();
  console.log(title);
});


test('getting the current url of the page', async ({ page }) => {
    // navigate to the page https://the-internet-5chk.onrender.com/
    await page.goto("https://the-internet-5chk.onrender.com/");
    // get the current url of the page
    let currentUrl = page.url();
    console.log(currentUrl);
});


test('set the window size of the page', async ({ page }) => {
  // navigate to the page https://the-internet-5chk.onrender.com/
  await page.goto("https://the-internet-5chk.onrender.com/");
  // set the window size to 1280x720
  await page.waitForTimeout(3000);
  //await page.setViewportSize({ width: 1850, height: 1080 });
  // pause for 3 seconds to see the effect
  //await page.waitForTimeout(3000);
});