import {expect,test} from '@playwright/test';
import path from 'path';
import fs from 'fs'

test('File download', async ({page}) => {
    let promisedDownloadEvent = page.waitForEvent('download'); //do not use AWAIT for event listeners. otherwise it will block the code execution

    await page.goto("https://the-internet-5chk.onrender.com/download");
    await page.click("text='some-file.txt'");
    let download = await promisedDownloadEvent; //wait for the download to complete
    let downloadPath = path.join(__dirname, "./downloads", download.suggestedFilename());

    await download.saveAs(downloadPath);
    expect(fs.existsSync(downloadPath)).toBeTruthy();


});

test("File upload", async ({page}) => {
    await page.goto("https://the-internet-5chk.onrender.com/upload");
    
    let filePath = path.join(__dirname, "./uploads", "testUpload.txt");

    await page.waitForTimeout(1000);
    await page.setInputFiles("//input[@id='file-upload']", filePath);
    await page.waitForTimeout(1000);

    await page.click("//input[@id='file-submit']");
    await page.waitForTimeout(1000);

    await expect(page.getByText("File Uploaded!")).toBeVisible();



});