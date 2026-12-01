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
    await expect(editor).toHaveAttribute('contenteditable', 'true');

    await editor.click();
    await editor.press('Control+A');
    await editor.press('Backspace');
    await editor.pressSequentially('Текст, уведений автотестом');

    await expect(editor).toContainText('Текст, уведений автотестом');
  });
});