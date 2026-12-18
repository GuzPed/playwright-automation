import { test } from "@playwright/test";

test("", async ({ page }) => {
  console.log(process.env.PRACTICE_USERNAME);
  console.log(process.env.PRACTICE_PASSWORD);
});


test("Bypass autherntication by encoding the credidntials based64 format", async ({
  page,
}) => {
  let encodedCredentials = Buffer.from(
    `${process.env.PRACTICE_USERNAME}:${process.env.PRACTICE_PASSWORD}`).toString("base64");

  await page.setExtraHTTPHeaders({Authorization: `Basic ${encodedCredentials}`,});

  await page.goto("https://the-internet-5chk.onrender.com/basic_auth");

  await page.waitForTimeout(2000);
});