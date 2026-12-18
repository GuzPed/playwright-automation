import { expect } from '@playwright/test';

export class CommonUI {

    static async login(page) {
        const credentials = Buffer.from(`${process.env.SEP_USERNAME}:${process.env.SEP_PASSWORD}`).toString('base64');
        page.setExtraHTTPHeaders({
            'Authorization': `Basic ${credentials}`
        });

        await page.goto(process.env.SEP_QA_URL, { waitUntil: 'domcontentloaded' });
        await page.waitForLoadState('networkidle');
    }



    static async enterPersonaDetails(page, firsName, lastName, email, phoneNumber) {
        const firstNameInput = page.getByLabel('First Name');
        const lastNameInput = page.getByLabel('Last Name');
        const emailInput = page.getByLabel('Email Address');
        const phoneInput = page.getByLabel('Phone');

        //verify if the input fields are visible and enabled
        expect(await firstNameInput.isVisible()).toBeTruthy();
        expect(await firstNameInput.isEnabled()).toBeTruthy();
        expect(await lastNameInput.isVisible()).toBeTruthy();
        expect(await lastNameInput.isEnabled()).toBeTruthy();
        expect(await emailInput.isVisible()).toBeTruthy();
        expect(await emailInput.isEnabled()).toBeTruthy();
        expect(await phoneInput.isVisible()).toBeTruthy();
        expect(await phoneInput.isEnabled()).toBeTruthy();

        await firstNameInput.fill(firsName);
        await lastNameInput.fill(lastName);
        await emailInput.fill(email);
        await phoneInput.fill(phoneNumber);





    }
}