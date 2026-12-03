import { test, expect } from '@playwright/test';

  test.describe('Suite', () => {

  // Executes before every test inside this describe block
  test.beforeEach(async ({ page }) => {
  await page.goto('https://omayo.blogspot.com/');
  });

  test('Multi Selection Box', async ({ page, browserName}) => {
    /* await page.locator('#multiselect1').waitFor({
     state: 'visible'
 }); */
  browserName==='chromium'? await page.locator('#multiselect1').selectOption(['volvox','audix']) : await page.locator('#multiselect1').selectOption(['volvox','audix']);
  });

  test ('Get Href Attribute', async ({ page }) => {

  const hrefValue = await page.getByText('Page One').first().getAttribute('href');
  await expect(hrefValue).toBe('https://omayo.blogspot.com/2013/05/page-one.html');

  });

  test('Select Dropdown', async ({ page }) => {
    await page.locator('#drop1').selectOption('doc 3');
  });
  test('text area',async ({page})=>{
  await page.fill('#ta1','This is a sample Text on this page. This is a sample Text on this page. This is a sample Text on this page.');
  });  

  test ('text area 2 ', async ({page})=>{
    const locator = page.locator(
        "//h2[text()='Text Area Field Two']/parent::div//textarea"
    );


  let text: string = await locator.inputValue();
   text= text.replace(`was playing`,`was not playing`);
    await locator.fill(text);

    // Verify updated text
    await expect(locator).toHaveValue(text);
  })

  test('Search This Blog', async ({page})=>{
  //await page.waitForTimeout(2000); //hard wait pauses the test execution for the specified time in milliseconds
  //await page.waitForSelector('.gsc-input',{timeout: 30000});
  //await page.waitForLoaderState('domcontentloaded');
  await page.locator('.gsc-input').nth(1).fill('Playwright');
  await page.locator('.gsc-search-button').nth(1).press('Enter');
  await expect(page.locator('//div[contains(text(),"No posts matching the query") and @class="status-msg-body"]')).toBeVisible();
  });

  test('radio button', async ({page})=>{
  await page.locator('#radio1').check();
  await expect(page.locator('#radio1')).toBeChecked();
  });

  test('checkbox', async ({page})=>{
  await page.locator('#checkbox2').check();
  await expect(page.locator('#checkbox2')).toBeChecked();
  });
  
  test('alert', async({page})=>{
  await page.getByRole('button', { name: 'Alert' }).click();
  await page.on('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
    });
  });

  test('Verify button status', async ({ page }) => {
    const button = page.locator('#but1');
    //await expect(button).toHaveAttribute('disabled',''); //''-value is blank because the attribute is present but has no value. If the attribute is not present, it will return null.
    await expect(button).toBeDisabled();
    await expect(page.locator('#but2')).toBeEnabled();

});

  test('upload file', async ({ page }) => {
  const filePath = 'tests/testData/sample.txt';
  await page.setInputFiles('#uploadfile', filePath);
  //await expect(page.locator('#uploadedFilePath')).toHaveValue(/sample.txt$/);
  //await expect(page.locator('#uploadedFilePath')).toContainText('sample.txt');
  });

  /*test('download file', async ({ page }) => {
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#downloadbutton').click();
  const download = await downloadPromise;
  expect.soft (download.suggestedFilename()).toBe('sample.txt'); //soft assertion will not stop the test execution if the assertion fails. It will continue to execute the next steps in the test.
  await download.saveAs('tests/testData/${download.suggestedFilename()}');
  });*/

  /*test('iframe', async ({ page }) => {
  // Locate the outer frame
    const outerFrame = page.frameLocator('#outerFrame');

    // Locate the inner frame
    const innerFrame = outerFrame.frameLocator('#innerFrame');

    // Enter username and password inside inner frame
    await innerFrame.locator('#username').fill('admin');

    await innerFrame.locator('#password').fill('admin123');

    // Click Login button inside outer frame
    await outerFrame.locator('#login').click();
  });*/

  test('handling popup window', async ({ page, context }) => {
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Open a popup window' }).click()
  ]);
  await newPage.waitForLoadState();
  await expect(newPage).toHaveTitle('New Window');
  await newPage.close();
  });

  test('handling Multiple windows', async ({ page, context }) => {
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'SeleniumTutorial' }).click()
  ]);
  await newPage.waitForLoadState();
  await newPage.keyboard.press('Tab');
  await newPage.keyboard.press('Tab');
  await newPage.keyboard.press('Enter');

  await expect(newPage).toHaveTitle('Selenium143 ');
 // await page.bringToFront(); //Bring the main page to front just to see, Action's will be performed even if we are not giving this line
  await expect(page).toHaveTitle('omayo (QAFox.com)');
  page.close();
  });

  

  /*
  Promise.all
  Promise.all is used to run multiple asynchronous operations in parallel and wait for all of them to complete. It takes an array of promises as input and returns a single promise that resolves when all the input promises have resolved or rejects if any of the input promises reject.
  In the above code, Promise.all is used to wait for the new page to open after clicking the link. It waits for both the click event and the new page event to complete before proceeding. This ensures that the new page is fully loaded before we perform any actions on it.

  Promise.any
  Promise.any is used to run multiple asynchronous operations in parallel and wait for the first one to complete successfully. It takes an array of promises as input and returns a single promise that resolves with the value of the first resolved promise or rejects if all the input promises reject.
  In the above code, Promise.any is not used. However, if we were to use it, it would wait for the first promise to resolve successfully and ignore any rejected promises. This can be useful when we want to perform an action as soon as one of the promises resolves successfully, without waiting for all of them to complete.

  Promise.allSettled
  Promise.allSettled is used to run multiple asynchronous operations in parallel and wait for all of them to complete, regardless of whether they resolve or reject. It takes an array of promises as input and returns a single promise that resolves with an array of objects representing the outcome of each input promise (either fulfilled or rejected).
  In the above code, Promise.allSettled is not used. However, if we were to use it, it would wait for all the promises to complete and return an array of objects indicating whether each promise was fulfilled or rejected. This can be useful when we want to know the outcome of all the promises, regardless of whether they succeeded or failed.

  Promise.race
  Promise.race is used to run multiple asynchronous operations in parallel and wait for the first one to complete, either successfully or rejected. It takes an array of promises as input and returns a single promise that resolves with the value of the first resolved promise or rejects with the reason of the first rejected promise.
  In the above code, Promise.race is not used. However, if we were to use it, it would wait for the first promise to complete and ignore any remaining promises. This can be useful when we want to perform an action as soon as one of the promises completes, regardless of whether it succeeds or fails.
  */


  test('Store table data in Array', async ({ page }) => {

    const table = page.locator('#table1');

    // Get column headers
    const headers = await table.locator('thead th').allTextContents();

    // Get all table rows
    const rows = await table.locator('tbody tr').all();

    // Array to store table data
    const tableData: Array<Record<string, string>> = [];

    for (const row of rows) {
        const values = await row.locator('td').allTextContents();
        const rowData: Record<string, string> = {};
        for (let i = 0; i < headers.length; i++) {
            rowData[headers[i].trim()] = values[i].trim();
        }
        tableData.push(rowData);
    }
    console.log(tableData);
  });
  
});