import { test, expect } from './fixtures';
import { makeCustomer, makeBoundaryCustomerCases } from './data/factories';

test.describe('ЛР8 — оформлення замовлення та Варіант 5 (межові дані покупця)', () => {
  test('оформлення замовлення зі стандартними згенерованими даними завершується подякою', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.product('Sauce Labs Backpack').addToCart();
    await inventoryPage.header.openCart();
    await expect(cartPage.item('Sauce Labs Backpack').name).toBeVisible();

    await cartPage.checkout();
    await checkoutPage.fillCustomer(makeCustomer());
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('порожнє прізвище блокує перехід до огляду замовлення', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await inventoryPage.product('Sauce Labs Onesie').addToCart();
    await inventoryPage.header.openCart();
    await cartPage.checkout();

    await checkoutPage.fillCustomer(makeCustomer({ lastName: '' }));

    await expect(checkoutPage.error).toContainText(/Last Name is required/);
  });

  for (const scenario of makeBoundaryCustomerCases()) {
    test(`варіант 5 (межові дані покупця): ${scenario.label}`, async ({
      inventoryPage,
      cartPage,
      checkoutPage,
    }) => {
      await inventoryPage.product('Sauce Labs Bike Light').addToCart();
      await inventoryPage.header.openCart();
      await cartPage.checkout();

      await checkoutPage.fillCustomer(scenario.customer);
      await checkoutPage.finish();

      await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    });
  }
});
