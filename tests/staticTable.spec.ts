

import{test, expect, Locator} from '@playwright/test';

test('static table',async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    const table:Locator= await page.locator('table[name="BookTable"] tbody'); // table locator
    expect(table).toBeVisible();

    //count no. of rows in the table

    const rowsInTable:Locator= table.locator('tr'); //  to find all rows in the table
    const rowCount:number= await rowsInTable.count();
    console.log('No. of rows in the table are: '+rowCount);
    expect(rowCount).toBe(7); // to check if there are 7 rows in the table


    //count no of coloumns in the table
    const columns:Locator= await rowsInTable.locator('th');
    const columnsCount:number= await columns.count();
    console.log(`Column count is, ${columnsCount}`);

    expect(columnsCount).toBe(4); // to check if there are 4 columns in the table

    //read all data from 3rd row

    const secondRowCells:Locator=   rowsInTable.nth(2).locator('td');
    const secondRowTexts:string[]=await secondRowCells.allInnerTexts();
    console.log('Data in 3rd row is: '+secondRowTexts); 
    expect(secondRowTexts).toEqual(['Learn Java',	'Mukesh',	'Java',	'500']);
    await expect(secondRowCells).toHaveText(['Learn Java',	'Mukesh',	'Java',	'500']);
    // to check if the data in 3rd row is as expected

    

})
