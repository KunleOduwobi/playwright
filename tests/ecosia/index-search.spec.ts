import { test, expect } from '@playwright/test';
import { IndexPage } from '../../page-objects/index-page';

test.describe('Ecosia Search', () => {
    let indexPage: IndexPage;

    test.beforeEach(async ({ page }) => {
        indexPage = new IndexPage(page);
        await indexPage.getStarted();
    });

    test('should have search field visible @smoke @search', async () => {
        await indexPage.searchFieldVisible();
    });

    test('should search for berlin and show results @smoke @search', async () => {
        await indexPage.searchFromIndexPage('berlin');
        await expect(indexPage.page.locator('[data-test-id="mainline-result-web"]').first().locator('[data-test-id="result-title"]')).toBeVisible();
        // .locator('data-test-id="result-title"')
    });
});