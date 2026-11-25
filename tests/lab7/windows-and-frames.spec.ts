import { test, expect } from '@playwright/test';

test.describe('ЛР7 — Крок 6: Нові вкладки та фрейми', () => {
  test('відкриття посилання в новій вкладці', async ({ page, context }) => {
    await page.goto('/windows');

    const pagePromise = context.waitForEvent('page');
    await page.getByRole('link', { name: 'Click Here' }).click();
    const newPage = await pagePromise;

    await newPage.waitForLoadState();
    await expect(newPage.locator('h3')).toHaveText('New Window');

    // Вихідна вкладка залишається доступною
    await expect(page.locator('h3')).toHaveText('Opening a new window');

    await newPage.close();
  });

  test('звертання до вмісту вбудованого редактора у фреймі', async ({
    page,
  }) => {
    await page.goto('/iframe');

    const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
    await expect(editor).toBeVisible();

    const isEditable = await editor.getAttribute('contenteditable');
    if (isEditable === 'true') {
      await editor.click();
      await page.keyboard.press('Control+A');
      await page.keyboard.type('Текст, уведений автотестом');
      await expect(editor).toContainText('Текст, уведений автотестом');
    } else {
      // На демо-стенді TinyMCE може працювати у режимі лише для читання
      await expect(editor).toContainText('Your content goes here.');
    }
  });
});
