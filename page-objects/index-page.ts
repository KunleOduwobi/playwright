import { expect, type Locator, type Page } from '@playwright/test';

export class IndexPage {
    readonly page: Page;
    readonly searchField: Locator;
    readonly searchInput: Locator
    readonly searchButton: Locator;
    readonly aiSearchButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchField = page.locator('[data-test-id="omnibox-search-form-search-field"]');
        this.searchInput = page.locator('[data-test-id="omnibox-search-form-input"]');
        this.searchButton = page.locator('[data-test-id="omnibox-search-form-submit"]');
        this.aiSearchButton = page.locator('[data-test-id="omnibox-search-form-ai-search"]');
    }

    async goto() {
        await this.page.goto('https://www.ecosia.org/');
    }

    async getStarted() {
        await this.goto();
        // assert page title to make sure we are on the right page
        await expect(this.page).toHaveTitle(/Ecosia/);
    }
    async searchFieldVisible() {
        await expect(this.searchField).toBeVisible();
    }
    async searchFromIndexPage(query: string) {
        await this.searchInput.click();
        await this.searchInput.fill(query);
        await this.searchButton.click();
    }
}

