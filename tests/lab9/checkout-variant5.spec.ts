import { test, expect } from './fixtures';
import { makeCustomer, makeBoundaryCustomerCases } from './data/factories';

test.describe('ЛР9 — оформлення замовлення, іменовані кроки та межові дані покупця', () => {
  test(
    'оформлення замовлення зі стандартними згенерованими даними завершується подякою',
    { tag: '@smoke' },
    async ({ inventoryPage, cartPage, checkoutPage }) => {
      await test.step('Додати товар Sauce Labs Backpack до кошика', async () => {
        await inventoryPage.product('Sauce Labs Backpack').addToCart();
      });

      await test.step('Відкрити кошик і перейти до оформлення замовлення', async () => {
        await inventoryPage.header.openCart();
        await expect(cartPage.item('Sauce Labs Backpack').name).toBeVisible();
        await cartPage.checkout();
      });

      await test.step('Заповнити форму покупця та підтвердити замовлення', async () => {
        await checkoutPage.fillCustomer(makeCustomer());
        await checkoutPage.finish();
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
      });
    },
  );

  test('порожнє прізвище блокує перехід до огляду замовлення', async ({
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await test.step('Додати товар і перейти до форми покупця', async () => {
      await inventoryPage.product('Sauce Labs Onesie').addToCart();
      await inventoryPage.header.openCart();
      await cartPage.checkout();
    });

    await test.step('Ввести дані з порожнім прізвищем і перевірити повідомлення про помилку', async () => {
      await checkoutPage.fillCustomer(makeCustomer({ lastName: '' }));
      await expect(checkoutPage.error).toContainText(/Last Name is required/);
    });
  });

  for (const scenario of makeBoundaryCustomerCases()) {
    test(`межові дані покупця: ${scenario.label}`, async ({
      inventoryPage,
      cartPage,
      checkoutPage,
    }) => {
      await test.step('Додати товар Sauce Labs Bike Light до кошика', async () => {
        await inventoryPage.product('Sauce Labs Bike Light').addToCart();
      });

      await test.step('Перейти до оформлення замовлення', async () => {
        await inventoryPage.header.openCart();
        await cartPage.checkout();
      });

      await test.step(`Заповнити дані (${scenario.label}) й підтвердити замовлення`, async () => {
        await checkoutPage.fillCustomer(scenario.customer);
        await checkoutPage.finish();
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
      });
    });
  }
});
