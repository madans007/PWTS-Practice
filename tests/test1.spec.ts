import { test, expect, Locator } from '@playwright/test';

// Test: Google homepage title
test('Google homepage has correct title', async ({ page }) => {
    await page.goto('https://www.google.com/');
    // Fix: await expect(page).toHaveTitle('Google');
    await expect(page).toHaveTitle(/Google/); // Use regex for localization/branding
    const pTitle: string = await page.title();
    console.log(pTitle);
});

test ('locators check',async ({page})=>{

    await page.goto('https://demo.nopcommerce.com/');
    const logo:Locator= page.getByAltText('nopCommerce demo store');
    await expect(logo).toBeVisible();
    // await is used when it returns promise or there is any action performed on that element
    const text:Locator = page.getByText('Welcome to our store');
    await expect(text).toBeVisible();
    await page.getByRole('link', {name:'Register'}).click();  // see doc by Pavan 
    const heading:Locator=page.getByRole('heading', {name:'Register'}); // also by text can be done
    await expect(heading).toBeVisible();
    await page.getByLabel('First name:').fill('John');
    await page.getByLabel('Last name:').fill('Kenedy');
    await page.getByLabel('Email:').fill('abc@gmail.com');
    await page.getByPlaceholder('Search store').fill('Apple MacBook Pro'); //see placeholder
    




})