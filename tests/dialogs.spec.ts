

// alert(), confirm(), prompt() and beforeunload() dialogs

import {test, expect, Locator, Page} from '@playwright/test';

test('Simple dialogs',async ({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/');
//event listener for dialog

        //method and event name
    page.on('dialog', dialog=> dialog.accept());
    // for alert, confirm and beforeunload dialog, we can use accept() or dismiss()
    // for prompt dialog, we can use accept(promptText) or dismiss()
    // dialog.message() to get the message in the dialog
    
    // alert dialog
    await page.locator('button#alertBtn').click();
    ;
})