import { test, expect } from '@playwright/test';


test('has title', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
  //await page.pause();

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Automation Testing Practice: PlaywrightPractice/);
});



test('get Dynamic button', async ({ page }) => {
 await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');

  // Click the get started link.
  await page.getByRole('textbox', { name: 'username' }).fill('testuser');

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Dynamic Button' })).toHaveText('Dynamic Button');
   const screenshot = await page.screenshot({
      path: `screenshots/homepage-${Date.now()}.png`,
    fullPage: true
   });
   await test.info().attach('Homepage Screenshot', {
    body: screenshot,
    contentType: 'image/png'
  });
  
});


test('simple alert check',async({page})=>{
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html');
  await page.getByRole('button', { name: 'Simple Alert' }).click();
  await page.on('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    //await page.pause();
    const screenshot = await page.screenshot({
      path: `screenshots/homepage-${Date.now()}.png`,
    fullPage: true
});
    await test.info().attach('Homepage Screenshot', {
    body: screenshot,
    contentType: 'image/png'
});
    await dialog.accept();
  });
});

