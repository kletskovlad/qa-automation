import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { ItemDetailsPage } from '../pages/ItemDetailsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage, CustomerData } from '../pages/CheckoutPage';

type Lab10Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  itemDetailsPage: ItemDetailsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export function makeCustomer(overrides: Partial<CustomerData> = {}): CustomerData {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode(),
    ...overrides,
  };
}

export const test = base.extend<Lab10Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await page.goto('/inventory.html');
    await use(new InventoryPage(page));
  },
  itemDetailsPage: async ({ page }, use) => {
    await use(new ItemDetailsPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export { expect };
