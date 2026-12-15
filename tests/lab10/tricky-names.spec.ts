import { test, expect, makeCustomer } from './fixtures';
import names from './data/tricky-last-names.json';

test.describe('Крок 3 — параметризована перевірка межових прізвищ (tricky-last-names.json)', () => {
  for (const { value, reason } of names) {
    test(`прізвище: ${reason}`, async ({ inventoryPage, cartPage, checkoutPage, page }) => {
      await inventoryPage.addProductToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();

      await checkoutPage.fillCustomer(makeCustomer({ lastName: value }));

      // Оракул: порожнє прізвище блокується повідомленням Last Name is required,
      // усі непорожні рядки (включно зі спецсимволами, емодзі та 150 символами) форма приймає.
      if (value.length === 0) {
        await expect(checkoutPage.errorMessage).toBeVisible();
        await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
      } else {
        await expect(page).toHaveURL(/checkout-step-two\.html/);
      }
    });
  }
});
