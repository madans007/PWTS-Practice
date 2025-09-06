import { test, expect, Locator } from '@playwright/test';

test('comparing methods', async ({ page }) => {

    await page.goto('https://demowebshop.tricentis.com/');
    const eachProdWebElement: Locator = page.locator('h2.product-title a'); // Fixed locator
    const prodCount: number = await eachProdWebElement.count(); // to count how many products are there

    for (let i = 0; i < prodCount; i++) {

        const prodTextNames: string | null = await eachProdWebElement.nth(i).innerText(); // to get text of each product
        console.log(prodTextNames); // print all product names
        // can also use TextContent() but use it with trim() and null check



        // THe above one is a locator amnd hence only traditional for loop is used
    }

    // 2. similarly now lets see allinnerText() and allTextContents()
    // meaning it return group of text in one go

   /* const allInnerTexts: Array<string> = await productNames.allInnerTexts();
    console.log(allInnerTexts);
    */

    const allTextContents:string[]=await eachProdWebElement.allTextContents(); // it returns array of string
    const trimmedTextCont:string[]=allTextContents.map(text=>text.trim());// trim to remove extra spaces
    console.log(trimmedTextCont);
    expect(trimmedTextCont).toContain('Build your own computer'); // to check if this product is present in the list

    // the above one is array of string and hence can use for in loop or map or for of loop and traditional for loop


    // 3. all() method
    // we can convert all locators into an array of locators and then use for of loop

    const allProdWebEle:Locator[]=await eachProdWebElement.all();
    for(const ele of allProdWebEle){
        const eleText:string= await ele.innerText();
        console.log(eleText);
    }
    //OR for the samewe can do this way,
    /*
    const eleTextOfOne:string= await allProdWebEle[1].innerText();
    console.log(eleTextOfOne);
    */
})