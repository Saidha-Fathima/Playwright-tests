// @ts-check
import { test, expect } from '@playwright/test';

test.only('has title', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
      await page.locator('#login-button').click();
        await page.waitForTimeout(600000);
  // Expect a title "to contain" a substring.
 // await expect(page).toHaveTitle(/Playwright/);
 // const newPage = await context.newPage();
 // debugger;
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
