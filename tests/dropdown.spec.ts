
//static dropdown

import{test, expect, Locator} from '@playwright/test';


test('single select dropdown',async ({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('#country').selectOption('India');  //select by visible text
    // await page.locator('#country').selectOption({value: 'uk'}); //select by value
    // await page.locator('#country').selectOption({index: 3}); //select by index
    // await page.locator('#country').selectOption({label: 'India'}); //select by label


    // check number of options in dropdown

    const dropdownOptions:Locator =page.locator('select#country option');
    await expect(dropdownOptions).toHaveCount(10);
  

    //check if an option is present in dropdown
    // iam trimming values below so that no extra spaces are there
    const optionText:Array<string>= (await dropdownOptions.allTextContents()).map(text=>text.trim());
    console.log(optionText);
    expect(optionText).toContain('India');

    // just printing teh options
    for(const option in optionText){
      console.log(option);
    }

    await page.waitForTimeout(5000);



})