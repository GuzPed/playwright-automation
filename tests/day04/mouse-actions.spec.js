import { test } from '@playwright/test';

test.describe('mouse actions', () => {
  //create a beforeeach to go https://the-internet-5chk.onrender.com/
    test.beforeEach(async ({ page }) => {
      await page.goto("https://the-internet-5chk.onrender.com/");
      await page.waitForTimeout(1000);
    });
    
    test.afterEach(async ({ page }) => {
        await page.waitForTimeout(1000);
    });

  test("left click", async ({ page }) => {
    await page.click("text='A/B Testing'");
  });

  test("right click", async ({ page }) => {
    await page.click("text='A/B Testing'", {button:"right"});
  });

  test("hover", async ({ page }) => {
    await page.click("text='Hovers'");
    await page.waitForTimeout(1000);
    //await page.hover("//img[@alt='User Avatar']"); // from page you have provide locator

    let elements = await page.locator("//img[@alt='User Avatar']").all();
    for ( let each of elements){
        await page.waitForTimeout(1000);
        await each.hover(); //no need something in parentesis
    }

  });

  test("scrolling", async ({ page }) => {
    await page.mouse.wheel(0, 2000);
  });

  test("scrolling to specific element", async ({ page }) => {

    let inputsLink = page.getByText("Inputs");

    await page.waitForTimeout(1000);
    await inputsLink.scrollIntoViewIfNeeded();
    await inputsLink.click();  //it will not scroll on web, its done by autoscrolling, it will clickc

  });

  test("drag and drop", async ({ page }) => {
    await page.click("text='Drag and Drop'");
    await page.waitForTimeout(1000);
   // await page.dragAndDrop("//div[@id='column-a']", "//div[@id='column-b']");

    let boxA = page.locator("//div[@id='column-a']");
    let boxB = page.locator("//div[@id='column-b']");
    boxA.dragTo(boxB)




  });
});