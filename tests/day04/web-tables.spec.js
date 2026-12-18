import { test, expect } from "@playwright/test";

test("tables", async ({ page }) => {
  await page.goto("https://the-internet-5chk.onrender.com/web-tables");

  let table = await page.locator("//table[@id='ctl00_MainContent_orderGrid']");

  let rows = await table.locator("//tr").all();

  expect(rows.length).toBe(9);

  let columns = await table.locator("//th").all();
  expect(columns.length).toBe(13);

  let cells = await table.locator("//td").all();
  expect(cells.length).toBe(104);

  for (let cell of cells) {
    console.log(await cell.textContent());
  }
});

test("tables2", async ({ page }) => {
  await page.goto("https://the-internet-5chk.onrender.com/web-tables");

  let table = await page.locator("//table[@id='ctl00_MainContent_orderGrid']");

  let rows = await table.locator("//tr").all();

  for (let row of rows) {
    let cells = await row.locator("td").all();

    for (let i = 1; i < cells.length - 1; i++) {
      console.log(await cells[i].textContent());
    }
  }
});


test("tables3", async ({ page }) => {
  await page.goto("https://the-internet-5chk.onrender.com/web-tables");

  let table = await page.locator("//table[@id='ctl00_MainContent_orderGrid']");

  let checkboxes = await table.locator("//input[@type='checkbox']").all();

  for (let checkbox of checkboxes) {
    await checkbox.check();
    await page.waitForTimeout(1000); // wait for half a second to observe the checkbox being checked
    console.log(await checkbox.isChecked());
  }

});