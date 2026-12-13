import { type Locator } from '@playwright/test';

export class SideMenu {
  readonly allItemsLink: Locator;
  readonly aboutLink: Locator;
  readonly logoutLink: Locator;
  readonly resetLink: Locator;
  private readonly closeButton: Locator;

  constructor(readonly root: Locator) {
    this.allItemsLink = root.locator('#inventory_sidebar_link');
    this.aboutLink = root.locator('#about_sidebar_link');
    this.logoutLink = root.locator('#logout_sidebar_link');
    this.resetLink = root.locator('#reset_sidebar_link');
    this.closeButton = root.locator('#react-burger-cross-btn');
  }

  item(name: 'All Items' | 'About' | 'Logout' | 'Reset App State'): Locator {
    return this.root.locator('.bm-item-list a', { hasText: name });
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }

  async resetAppState(): Promise<void> {
    await this.resetLink.click();
  }

  async close(): Promise<void> {
    await this.closeButton.click();
    await this.root.page().locator('.bm-menu-wrap[aria-hidden="true"]').waitFor({ state: 'attached' });
  }
}
