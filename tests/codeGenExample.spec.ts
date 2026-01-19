import { test, expect } from '@playwright/test';

test.describe('navigation', () => {
  test.beforeEach(async ({ page }) => {
    // Go to the starting url before each test.
    await page.goto('https://demo.playwright.dev/todomvc/#/');
  });

test('test', async ({ page }) => {
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('good morning');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByText('Mark all as complete').click();
  await expect(page.getByTestId('todo-title')).toBeVisible();
  await expect(page.getByTestId('todo-title')).toContainText('good morning');
  await expect(page.locator('body')).toMatchAriaSnapshot(`
    - text: This is just a demo of TodoMVC for testing, not the
    - link "real TodoMVC app.":
      - /url: https://todomvc.com/
    - heading "todos" [level=1]
    - textbox "What needs to be done?"
    - checkbox "❯Mark all as complete"
    - text: ❯Mark all as complete
    - list:
      - listitem:
        - checkbox "Toggle Todo"
        - text: good morning
    - strong: "1"
    - text: item left
    - list:
      - listitem:
        - link "All":
          - /url: "#/"
      - listitem:
        - link "Active":
          - /url: "#/active"
      - listitem:
        - link "Completed":
          - /url: "#/completed"
    - contentinfo:
      - paragraph: Double-click to edit a todo
      - paragraph:
        - text: Created by
        - link "Remo H. Jansen":
          - /url: http://github.com/remojansen/
      - paragraph:
        - text: Part of
        - link "TodoMVC":
          - /url: http://todomvc.com
    `);
  });
});

