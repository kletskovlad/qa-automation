import { test, expect, type Page } from '@playwright/test';
import { USERS } from '../e2e/data';

// Цей файл запускається окремо через playwright.experiment.config.ts.
// Нативний click не очікує завершення навігації, тому вимірюється саме
// поведінка фіксованої паузи або очікувального твердження.
async function startLoginWithoutNavigationWait(page: Page) {
  await page.getByRole('button', { name: 'Login' }).evaluate((button) => {
    (button as HTMLElement).click();
  });
}

test.describe('Експеримент: performance_glitch_user', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill(USERS.slow.username);
    await page.getByPlaceholder('Password').fill(USERS.slow.password);
  });

  test('@fixed-1000 пауза 1000 мс — одноразова перевірка тексту', async ({ page }) => {
    await startLoginWithoutNavigationWait(page);
    await page.waitForTimeout(1000); // тільки для експерименту
    const pageText = await page.locator('body').textContent();
    expect(pageText).toContain('Products'); // звичайне одноразове твердження
  });

  test('@auto-wait автоматичне очікування переходу', async ({ page }) => {
    await startLoginWithoutNavigationWait(page);
    await expect(page).toHaveURL(/inventory/); // твердження з автоматичним повтором
  });

  test('@fixed-5000 пауза 5000 мс — одноразова перевірка тексту', async ({ page }) => {
    await startLoginWithoutNavigationWait(page);
    await page.waitForTimeout(5000); // тільки для експерименту
    const pageText = await page.locator('body').textContent();
    expect(pageText).toContain('Products'); // звичайне одноразове твердження
  });
});
