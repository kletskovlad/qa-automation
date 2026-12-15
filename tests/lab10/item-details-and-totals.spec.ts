import { test, expect, makeCustomer } from './fixtures';

test.describe('Частина 2.1 — картка деталей товару та перевірка підсумку замовлення', () => {
  test('відкриття картки товару відображає назву, опис, ціну та дозволяє додати в кошик', async ({
    inventoryPage,
    itemDetailsPage,
    page,
  }) => {
    await inventoryPage.openProductDetails('Sauce Labs Backpack');
    await expect(page).toHaveURL(/inventory-item\.html\?id=4/);
    await expect(itemDetailsPage.itemName).toHaveText('Sauce Labs Backpack');
    await expect(itemDetailsPage.itemPrice).toHaveText('$29.99');
    await expect(itemDetailsPage.itemDescription).toContainText('carry.allTheThings()');

    await itemDetailsPage.addToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(itemDetailsPage.removeButton).toBeVisible();

    await itemDetailsPage.goBackToCatalog();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('розрахунок підсумкової суми та податку 8% на кроці огляду замовлення', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    // Sauce Labs Backpack ($29.99) + Sauce Labs Bike Light ($9.99) = $39.98; податок 8% = $3.20; разом = $43.18
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillCustomer(makeCustomer());

    await expect(checkoutPage.subtotalLabel).toHaveText('Item total: $39.98');
    await expect(checkoutPage.taxLabel).toHaveText('Tax: $3.20');
    await expect(checkoutPage.totalLabel).toHaveText('Total: $43.18');
  });
});
