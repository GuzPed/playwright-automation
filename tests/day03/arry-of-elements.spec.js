/*
1. verify that there are exactly 50 link elements within the <url> tag.

2. verify that each of the 50 link elements within the <url> tag is visible and clicakble

3. verify that each of the 50 link elements within the <url> tag has a valid href attribute

*/
import { test, expect } from '@playwright/test';

let elements;

test.describe('array elements', () => {
    //create beforeeach to navigate to the page
    test.beforeEach(async ({ page }) => {
        await page.goto("https://the-internet-5chk.onrender.com/");

        elements = await page
          .locator("//ul[@class='list-group']/li/a")
          .all();
    });


  test('1verify that there are exactly 50 link elements within the <url> tag', async ({ page }) => {
    //let elements = await page.locator("//ul[@class='list-group']/li/a").all();

    expect(elements.length).toBe(50);

    expect(elements.length).toBeGreaterThanOrEqual(40);

  });

  test('2verify that each of the 50 link elements within the <url> tag is visible and clicakble', async ({ page }) => {
    //let elements = await page.locator("//ul[@class='list-group']/li/a").all();

    for (let element of elements) {
    
        await expect(element).toBeVisible();
        expect(await element.isVisible()).toBeTruthy();
        await expect(element).toBeEnabled();
        expect(await element.isEnabled()).toBeTruthy();
    }


  });

  test('3verify that each of the 50 link elements within the <url> tag has a valid href attribute', async ({ page }) => {
    //let elements = await page.locator("//ul[@class='list-group']/li/a").all();

    for (let element of elements) {
        await element.getAttribute('href');
        console.log(await element.getAttribute('href'));
    }
  });
});