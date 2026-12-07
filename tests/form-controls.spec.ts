import { expect, test } from '@playwright/test';

test.describe('Form controls — the-internet.herokuapp.com', () => {
  test('dropdown keeps the selected option', async ({ page }) => {
    await page.goto('/dropdown');
    const dropdown = page.locator('#dropdown');
    await dropdown.selectOption('1');
    await expect(dropdown).toHaveValue('1');
    await expect(page.locator('#dropdown option:checked')).toHaveText('Option 1');
  });

  test('checkboxes can be checked and unchecked', async ({ page }) => {
    await page.goto('/checkboxes');
    const checkboxes = page.getByRole('checkbox');
    await expect(checkboxes.nth(0)).not.toBeChecked();
    await expect(checkboxes.nth(1)).toBeChecked();

    await checkboxes.nth(0).check();
    await checkboxes.nth(1).uncheck();
    await expect(checkboxes.nth(0)).toBeChecked();
    await expect(checkboxes.nth(1)).not.toBeChecked();
  });
});
