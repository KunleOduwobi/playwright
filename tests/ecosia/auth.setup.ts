import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  await page.goto('https://www.ecosia.org/');
  await page.getByRole('button', { name: 'Accept all' }).click();
  // Wait for the final URL to ensure that the cookies are actually set.
  await page.waitForURL('https://www.ecosia.org/');
//   Also wait for accept all button not to be visible
  await expect(page.getByRole('button', { name: 'Accept all' })).toBeHidden();

  await page.context().storageState({ path: authFile });
});