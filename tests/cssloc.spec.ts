
// relative css locators

/*

tagname#id
tagname.classname
tagname[attribute='value']
tagname.classname#id[attribute='value']
tagname[attribute1='value'][attribute2='value']
tagname.classname[attribute1='value'][attribute2='value']

css - cascading style sheets
*/

import{test, expect, Locator} from '@playwright/test';

test('verify css locators', async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/');
    await page.locator('input#small-searchterms').fill('T-Shirts');
    const searchbox:Locator = page.locator('input#small-searchterms');
    await expect(searchbox).toBeVisible();

})



// absolute css locators

// meaning ut starst from teh root element

//others

// tagname[attribute$='ending value partial']. // means you can use partial value from ending
// tagname[attribute^='starting value partial']. // means you can use partial value from starting
// tagname[attribute*='middle value partial']. // means you can use partial value from
// tagname:has-text('text value')  // use when there is no attribute or id or class name
