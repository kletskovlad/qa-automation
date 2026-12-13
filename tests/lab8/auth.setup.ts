import fs from 'node:fs';
import path from 'node:path';
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from './pages/login.page';
import { USERS } from './data/factories';

const authFile = '.auth/standard.json';

setup('вхід стандартного користувача та збереження стану сесії', async ({ page }) => {
  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.loginAs(USERS.standard.username, USERS.standard.password);

  await expect(page).toHaveURL(/\/inventory\.html(?:\?.*)?$/);
  await page.context().storageState({ path: authFile });
});
