import{test, expect, Locator} from '@playwright/test';


test('test action actions demo',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('input#name').fill('JohnK');
    const textbox:Locator= page.locator('input#name');
    await expect(textbox).toBeVisible();
    await expect(textbox).toBeEnabled();
    await expect(textbox).toHaveValue('JohnK');

})

test('radio button demo',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    const maleRadio:Locator =  page.locator('input.form-check-input[id="male"]');
    await expect(maleRadio).toBeVisible();
    await expect(maleRadio).toBeEnabled();
    await expect(maleRadio).not.toBeChecked();
    await page.waitForTimeout(3000);
    await maleRadio.check();
    await expect(maleRadio).toBeChecked();

})


test.only('checkbox demo',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.getByLabel('Sunday').check();
    expect(await page.getByLabel('Sunday').isChecked()).toBeTruthy();
    await page.waitForTimeout(3000);
    

    // select multiple checkboxes

    const days:string[]=['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const checkboxes:Locator[]=days.map(index => page.getByLabel(index));
    expect(checkboxes.length).toBe(7);


    for (const checkbox of checkboxes) {
        await checkbox.check();
        expect(await checkbox.isChecked()).toBeTruthy();
    }

    for(const checkbox of checkboxes.slice(-3)){
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
    }
    await page.waitForTimeout(5000);

   })

