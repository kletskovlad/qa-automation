import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;
  readonly error: Locator;
  readonly logo: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.submitButton = page.getByRole('button', { name: 'Login' });
    this.error = page.getByTestId('error');
    this.logo = page.locator('.login_logo');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async loginAs(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async submitEmpty(): Promise<void> {
    await this.submitButton.click();
  }

  usernameStrategies(): Array<{ name: string; locator: Locator }> {
    return [
      { name: '1. Role', locator: this.page.getByRole('textbox', { name: 'Username' }) },
      { name: '2. Placeholder', locator: this.usernameInput },
      { name: '3. Test ID', locator: this.page.locator('[data-test="username"]') },
      { name: '4. CSS', locator: this.page.locator('#user-name') },
      { name: '5. XPath', locator: this.page.locator('//input[@data-test="username"]') },
    ];
  }
}
