import { type Locator } from '@playwright/test';

export class Header {
  readonly cartBadge: Locator;
  private readonly cartLink: Locator;
  private readonly openMenuButton: Locator;

  constructor(readonly root: Locator) {
    this.cartBadge = root.locator('.shopping_cart_badge');
    this.cartLink = root.locator('.shopping_cart_link');
    this.openMenuButton = root.locator('#react-burger-menu-btn');
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async openMenu(): Promise<void> {
    await this.openMenuButton.click();
    await this.root.page().locator('.bm-menu-wrap[aria-hidden="false"]').waitFor({ state: 'visible' });
  }
}
