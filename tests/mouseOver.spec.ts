

import{test, expect, Locator} from '@playwright/test';

test('MouseOver', async({page})=>{

    page.goto('https://testautomationpractice.blogspot.com/');
    const pointMe:Locator= page.locator('button.dropbtn');
    await pointMe.hover();

    const laptops:Locator= page.locator('div.dropdown-content a:nth-child(2)');
    await laptops.hover();
    await page.waitForTimeout(5000);

})
