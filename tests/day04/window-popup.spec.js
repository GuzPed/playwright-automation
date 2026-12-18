import {expect, test } from '@playwright/test';

test('popup', async ({page}) => {

  await page.goto("https://the-internet-5chk.onrender.com/windows");
  
  //creating event listener for monitoring window pop-ups
  let promisedNewPage = page.waitForEvent('popup');


  await page.click("text='Click Here'")

  await page.waitForTimeout(1000); // wait for a second to observe the popup

  let newPage = await promisedNewPage;

  await  expect(newPage).toHaveTitle("New Window"); //new page
  await expect(page).toHaveTitle("Windows"); //the original page

  await page.bringToFront();
  let firtWindowElement = page.getByText("Opening a new window");
  await expect(firtWindowElement).toBeVisible();

  await page.bringToFront();
  let secondPageElement = newPage.getByText("New Window");
  await expect(secondPageElement).toBeVisible();

});