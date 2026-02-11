import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  tag: '@old'
  await page.goto('https://www.ecosia.org/');
  // await page.getByRole('button', { name: 'Accept all' }).click();
  await page.locator('[data-test-id="omnibox-search-form-input"]').click();
  await page.locator('[data-test-id="omnibox-search-form-input"]').fill('berlin');
  await page.goto('https://www.ecosia.org/search?method=index&q=berlin');
  await expect(page.getByLabel('Berlin.de: Berlin -')).toContainText('Berlin');
});