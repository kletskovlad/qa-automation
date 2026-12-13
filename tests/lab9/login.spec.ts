import { test, expect } from './fixtures';
import { USERS } from './data/factories';

test.describe('ЛР9 — сценарії входу (зі скинутим станом автентифікації)', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('standard_user потрапляє до каталогу', { tag: '@smoke' }, async ({ page, loginPage, inventoryPage }) => {
    await loginPage.loginAs(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/\/inventory\.html(?:\?.*)?$/);
    await expect(inventoryPage.title).toBeVisible();
  });

  test('locked_out_user бачить помилку та залишається на сторінці входу', async ({
    page,
    loginPage,
  }) => {
    await loginPage.loginAs(USERS.locked.username, USERS.locked.password);
    await expect(loginPage.error).toBeVisible();
    await expect(loginPage.error).toContainText(/locked out/i);
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('порожнє ім’я користувача відхиляється', async ({ page, loginPage }) => {
    await loginPage.submitEmpty();
    await expect(loginPage.error).toContainText(/Username is required/i);
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('перевірка п’яти стратегій локаторів поля Username через LoginPage', async ({
    loginPage,
  }) => {
    for (const item of loginPage.usernameStrategies()) {
      await expect(item.locator).toHaveCount(1);
      await expect(item.locator).toBeVisible();
    }
  });
});
