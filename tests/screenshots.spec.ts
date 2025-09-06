import{test, expect, Locator}from '@playwright/test';

test('screen name', async ({page})=>{

    await page.goto('https://www.google.com/');
    await page.screenshot({path:'scrn.png'});

})