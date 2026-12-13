import { test, expect } from './fixtures';

test.describe('ЛР9 — бічне меню та Logout (компонент SideMenu)', () => {
  test('меню відкривається й містить чотири очікувані пункти', async ({ inventoryPage }) => {
    await inventoryPage.header.openMenu();

    const expectedItems = ['All Items', 'About', 'Logout', 'Reset App State'] as const;
    for (const name of expectedItems) {
      const menuItem = inventoryPage.sideMenu.item(name);
      await expect(menuItem).toBeVisible();
      await expect(menuItem).toHaveText(name);
    }
  });

  test('Logout повертає на форму входу', { tag: '@smoke' }, async ({ page, inventoryPage, loginPage }) => {
    await inventoryPage.header.openMenu();
    await expect(inventoryPage.sideMenu.logoutLink).toBeVisible();
    await inventoryPage.sideMenu.logout();

    await expect(page).toHaveURL(/^https:\/\/www\.saucedemo\.com\/?(?:\?.*)?$/);
    await expect(loginPage.logo).toBeVisible();
    await expect(page).not.toHaveURL(/inventory\.html/);
  });
});
