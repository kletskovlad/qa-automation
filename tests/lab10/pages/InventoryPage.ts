import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cards: Locator;
  readonly sortSelect: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.cards = page.locator('.inventory_item');
    this.sortSelect = page.getByTestId('product-sort-container');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  itemByName(name: string): Locator {
    return this.cards.filter({ hasText: name });
  }

  async addProductToCart(name: string) {
    await this.itemByName(name).locator('button').click();
  }

  async openProductDetails(name: string) {
    await this.itemByName(name).locator('.inventory_item_name').click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
