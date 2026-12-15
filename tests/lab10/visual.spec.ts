import { test, expect } from './fixtures';

test.describe('Крок 5 та Частина 2.1 — візуальне регресійне тестування (@visual)', () => {
  test('сторінка каталогу standard_user відповідає еталону', { tag: '@visual' }, async ({
    inventoryPage,
    page,
  }) => {
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(page).toHaveScreenshot('inventory.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.01,
    });
  });

  test(
    'візуальне порівняння виявляє підміну зображень товарів у problem_user',
    { tag: '@visual' },
    async ({ browser }) => {
      const context = await browser.newContext();
      const page = await context.newPage();

      await page.goto('/');
      await page.getByTestId('username').fill('problem_user');
      await page.getByTestId('password').fill('secret_sauce');
      await page.getByTestId('login-button').click();
      await expect(page).toHaveURL(/inventory\.html/);

      // Порівнюємо з тим самим еталоном inventory.png (відмінність > 1% через зображення собак sl-404)
      await expect(page).toHaveScreenshot('inventory.png', {
        fullPage: true,
        animations: 'disabled',
        maxDiffPixelRatio: 0.01,
      });

      await context.close();
    },
  );

  test(
    'сторінка деталей товару з маскуванням динамічного бейджа кошика',
    { tag: '@visual' },
    async ({ inventoryPage, itemDetailsPage, page }) => {
      await inventoryPage.openProductDetails('Sauce Labs Backpack');
      await expect(itemDetailsPage.itemName).toHaveText('Sauce Labs Backpack');

      // Частина 2.1: маскування динамічного елемента (посилання/бейджа кошика в шапці)
      await expect(page).toHaveScreenshot('item-details-masked.png', {
        fullPage: true,
        animations: 'disabled',
        mask: [inventoryPage.cartLink],
        maxDiffPixelRatio: 0.01,
      });
    },
  );
});
