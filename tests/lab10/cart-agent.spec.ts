import { test, expect } from './fixtures';

test.describe('Крок 4 — тести сторінки кошика за планом агента Playwright', () => {
  test('видалення одного з двох товарів оновлює бейдж кошика та список', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveCount(2);

    await cartPage.removeItem('Sauce Labs Bike Light');
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemByName('Sauce Labs Backpack')).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('видалення останнього товару приховує бейдж кошика', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Onesie');
    await inventoryPage.openCart();

    await cartPage.removeItem('Sauce Labs Onesie');
    await expect(cartPage.items).toHaveCount(0);
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('кнопка Continue Shopping повертає до каталогу зі збереженням кошика', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Bolt T-Shirt');
    await inventoryPage.openCart();

    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('вміст кошика зберігається після перезавантаження сторінки', async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.addProductToCart('Sauce Labs Fleece Jacket');
    await inventoryPage.openCart();

    await page.reload();
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemByName('Sauce Labs Fleece Jacket')).toBeVisible();
  });
});
