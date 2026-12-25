const { test, expect } = require('@playwright/test');
const { credentials } = require('./env');

test('log in once', async ({ page }) => {
  const { email, password } = credentials();
  await page.goto('/');
  // Values are set through evaluate so they do not appear in the public HTML report.
  await page.getByPlaceholder('Email').evaluate((el, v) => { el.value = v; }, email);
  await page.getByPlaceholder('Password').evaluate((el, v) => { el.value = v; }, password);
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page).toHaveURL(/contactList/);
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});
