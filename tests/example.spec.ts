
import { test, expect } from '@playwright/test';

// Serial Test Execution
test.describe('Serial test Execution', () => {

  // Executes before every test inside this describe block
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // Configure serial execution
  test.describe.configure({ mode: 'serial' });

  // Test 1: Get Started link
  test('get started link', async ({ page }) => {

    await page.getByRole('link', { name: 'Get started' }).click();

  });

  // Test 2: Installation Heading and Page Navigation
  test('Installation Heading is displayed', async ({ page }) => {

    await page.getByRole('link', { name: 'Get started' }).click();

    await expect(
      page.getByRole('heading', { name: 'Installation' })
    ).toBeVisible();

    // Navigate back to homepage
    await page.goBack();

    // Verify page title
    await expect(page).toHaveTitle(/Playwright/);

  });

});

// Test 3: Verify installation command
test('Verify text', async ({ page , context}) => {

  await page.goto('https://playwright.dev/');

  await expect(
    page.locator('code.installCode_lxde').first()
  ).toHaveText('npm init playwright@latest');

  const newPage = await context.newPage(); 
  await newPage.goto('https://facebook.com/');
   // Verify page title
  // const title : String = await newPage.title();
    await expect((await newPage.title()).toString()).toContain('Facebook');
  //   await expect((await newPage.title()).toString()).toBe('Facebook');
});
