import { test } from '@playwright/test';


//this is not recommended for security reasons
test('Bypass authentication by embedding the credentials in the URL', async ({ page }) => {
    await page.goto("https://admin:admin@the-internet-5chk.onrender.com/basic_auth"); //give login:password@ url

    await page.waitForTimeout(2000)


});


test("Bypass autherntication by encoding the credidntials based64 format", async ({ page }) => {
    let encodedCredentials = Buffer.from("admin:admin").toString("base64");

    await page.setExtraHTTPHeaders({'Authorization': `Basic ${encodedCredentials}` });

    await page.goto("https://the-internet-5chk.onrender.com/basic_auth");

    await page.waitForTimeout(2000);


});