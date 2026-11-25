import { test, expect, type Dialog } from '@playwright/test';

test.describe('ЛР7 — Варіант 5: Контекстне меню (/context_menu)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/context_menu');
  });

  test('правий клік по області викликає alert і коректно приймається', async ({
    page,
  }) => {
    const hotSpot = page.locator('#hot-spot');
    await expect(hotSpot).toBeVisible();

    let capturedMessage = '';
    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      capturedMessage = dialog.message();
      await dialog.accept();
    });

    await hotSpot.click({ button: 'right' });

    expect(capturedMessage).toBe('You selected a context menu');
    await expect(hotSpot).toBeVisible();
  });

  test('лівий клік не викликає діалог, а повторний правий клік працює стабільно', async ({
    page,
  }) => {
    const hotSpot = page.locator('#hot-spot');
    await expect(hotSpot).toBeVisible();

    let unexpectedDialog = false;
    const guardHandler = async (dialog: Dialog) => {
      unexpectedDialog = true;
      await dialog.accept();
    };

    page.on('dialog', guardHandler);
    await hotSpot.click();
    page.off('dialog', guardHandler);

    expect(unexpectedDialog).toBe(false);

    page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe('You selected a context menu');
      await dialog.accept();
    });

    await hotSpot.click({ button: 'right' });
    await expect(hotSpot).toBeVisible();
  });
});
