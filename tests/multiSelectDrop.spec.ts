

import{test,expect,Locator} from '@playwright/test';

test('multiselect dropdown',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('#colors').selectOption(['Red','Green', 'Yellow']);  //select by visible text
    // await page.locator('#colors').selectOption(['red','green']); //select by value
    // await page.locator('#colors').selectOption([{index:0},{index:2}]); //select by index
    // await page.locator('#colors').selectOption([{label: 'Red'}, {label: 'Green'})]); //select by label     
})
