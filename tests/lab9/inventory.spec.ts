import { test, expect } from './fixtures';

test.describe('ЛР9 — каталог товарів (Page Object + фікстури)', () => {
  test('каталог містить шість товарів', async ({ inventoryPage }) => {
    await expect(inventoryPage.cards).toHaveCount(6);
  });

  test('сортування від дешевих до дорогих', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    await expect(inventoryPage.cards).toHaveCount(6);
    const prices = await inventoryPage.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('додавання Backpack оновлює лічильник кошика', { tag: '@smoke' }, async ({ inventoryPage }) => {
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
  });

  test('видалення Bike Light очищає лічильник кошика', async ({ inventoryPage }) => {
    const bikeLight = inventoryPage.product('Sauce Labs Bike Light');
    await bikeLight.addToCart();
    await expect(inventoryPage.header.cartBadge).toHaveText('1');
    await bikeLight.remove();
    await expect(inventoryPage.header.cartBadge).toHaveCount(0);
  });
});
