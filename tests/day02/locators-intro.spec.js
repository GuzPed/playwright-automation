import { test } from "@playwright/test";

test("", async ({ page }) => {
  //goto google
  await page.goto("https://www.google.com");

  await page.waitForTimeout(2000);

  let searchBox = page.locator("textarea[name='q']");

  //await searchBox.type("Guzel");

  await searchBox.fill("Cydeo");

  await page.waitForTimeout(2000);

  await searchBox.press("Enter");

  await page.waitForTimeout(2000);
});

/*
<textarea jsname="yZiJbe" class="gLFyf" aria-controls="Alh6id"
 aria-owns="Alh6id" autofocus="" maxlength="2048"
  aria-label="Search" placeholder="" aria-autocomplete="both"
   aria-expanded="false" aria-haspopup="false" autocapitalize="off" 
   autocomplete="off" autocorrect="off" id="ti6dpd" name="q" 
   role="combobox" rows="1" spellcheck="false" 
   data-ved="2ahUKEwijq7L79u6XAxXJA4AAHZEZB_wQ39UDegQIABAe"
    aria-activedescendant="" style=""></textarea>

*/

//textarea[@class="gLFyf"]
