import { test, expect } from '@playwright/test';
import { CommonUI } from './CommonUI';
import { faker } from '@faker-js/faker';


test.describe('Start application test cases @start-app-step', () => {
    test.beforeEach(async ({ page }) => {
        await CommonUI.login(page);
    });


    // test.beforeEach(async ({ page }) => {
    //     const credentials = Buffer.from(`${process.env.SEP_USERNAME}:${process.env.SEP_PASSWORD}`).toString('base64');
    //     page.setExtraHTTPHeaders({
    //         'Authorization': `Basic ${credentials}`
    //     });

    //     await page.goto(process.env.SEP_QA_URL);
    //     await page.waitForTimeout(2000);
    // });

  test("Verify that clicking the Terms & Conditions link opens a new Terms & Conditions tab.", async ({page}) => {
    let popuEvent = page.waitForEvent("popup");

    let termsAndConditionsTerms = page.getByRole('link', { name: 'Terms and conditions' });

    //verify that the link is visible and enabled
    expect(await termsAndConditionsTerms.isVisible()).toBeTruthy();
    expect(await termsAndConditionsTerms.isEnabled()).toBeTruthy();

    //click the link and wait for the popup to open
    await termsAndConditionsTerms.click();
    const newPage = await popuEvent;

    let termsAndConditionsHeading = newPage.getByRole('heading', { name: 'Terms and Conditions' });

    //verify that the heading is visible
    expect(await termsAndConditionsHeading.isVisible()).toBeTruthy();
  });


  test("Verify that the first stepper is blue initially and changes to green once Step 1 is completed.", async ({ page }) => {
    // const startApplicationStepper = page.locator('.step').filter({ hasText: 'Start Application' });

    // const startApplicationCircle = startApplicationStepper.locator('.step-circle');

    // const referralDropdown = page.getByRole('combobox', { name: 'How did you hear about us?' });
    // const nextButton = page.locator('button.next-button[type="submit"]');

    // await CommonUI.enterPersonaDetails(page, faker.person.firstName(), faker.person.lastName(), faker.internet.email(), faker.phone.number('##########'));

    
    // await expect(startApplicationCircle).toHaveCSS('background-color', 'rgb(1, 201, 255)');


    // await referralDropdown.press('Enter');
    // await page.getByRole('option', { name: 'Email', exact: true }).click();
    // await expect(nextButton).toBeEnabled();
    // await nextButton.click();
    // await expect(page.getByText('Choose a payment plan', { exact: true })).toBeVisible();

    // await expect(startApplicationCircle).toHaveCSS('background-color', 'rgb(172, 245, 138)');


    const firstNameInput = page.getByRole("textbox", {name: "First Name"});
    const lastNameInput = page.getByRole("textbox", { name: "Last Name" });
    const emailInput = page.getByRole("textbox", { name: "Email Address" });
    const phoneNumberInput = page.getByRole("textbox", { name: "Phone" });



    await expect(firstNameInput).toBeVisible();
    await expect(lastNameInput).toBeVisible();
    await expect(emailInput).toBeVisible();
    await expect(phoneInput).toBeVisible();

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const email = faker.internet.email();
    const phoneNumber = faker.string.number(10);

    await firstNameInput.fill(firstName);
    await lasttNameInput.fill(lastName);
    await emailInput.fill(email);
    await phoneNumberInput.fill(phoneNumber);

    expect(firstNameInput).toHaveValue(firstName);
    expect(lastNameInput).toHaveValue(lastName);
    expect(emailInput).toHaveValue(email);
    expect(phoneNumberInput).toHaveValue(phoneNumber);


















  });

  test("Verify that Step 2 stepper is blue and Step 1 stepper is green.", async ({ page }) => {


  });

});