import { test, expect } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';

test.describe('ЛР7 — Крок 5: Робота з файлами', () => {
  test('вивантаження файлу на сервер', async ({ page }) => {
    await page.goto('/upload');

    const filePath = path.join(__dirname, 'files', 'upload-sample.txt');
    await page.locator('#file-upload').setInputFiles(filePath);
    await page.locator('#file-submit').click();

    await expect(page.locator('#uploaded-files')).toHaveText(
      'upload-sample.txt',
    );
  });

  test('завантаження файлу зі сторінки', async ({ page }) => {
    await page.goto('/download');

    const links = page.locator('.example a');
    const count = await links.count();
    expect(count).toBeGreaterThan(0);

    let savedSize = 0;
    let suggestedName = '';

    for (let i = 0; i < count; i++) {
      const downloadPromise = page.waitForEvent('download');
      await links.nth(i).click();
      const download = await downloadPromise;

      suggestedName = download.suggestedFilename();
      const target = path.join(test.info().outputDir, suggestedName);
      await download.saveAs(target);

      if (fs.existsSync(target) && fs.statSync(target).size > 0) {
        savedSize = fs.statSync(target).size;
        break;
      }
    }

    expect(suggestedName).toBeTruthy();
    expect(savedSize).toBeGreaterThan(0);
  });
});