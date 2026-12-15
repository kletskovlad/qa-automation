import { test as setup, expect } from '@playwright/test';
import fs from 'node:fs';

const authFile = '.auth/standard.json';

setup('автентифікація standard_user для ЛР № 10', async ({ page }) => {
  fs.mkdirSync('.auth', { recursive: true });
  await page.goto('/');
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: authFile });
});
