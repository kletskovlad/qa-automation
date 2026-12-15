import { Page, Locator } from '@playwright/test';

/**
 * Сторінковий об'єкт картки окремого товару (/inventory-item.html?id=...).
 * Додано в межах Частини 2.1 ЛР № 10 для покриття нової функціональності.
 */
export class ItemDetailsPage {
  readonly page: Page;
  readonly itemName: Locator;
  readonly itemDescription: Locator;
  readonly itemPrice: Locator;
  readonly itemImage: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.itemName = page.getByTestId('inventory-item-name');
    this.itemDescription = page.getByTestId('inventory-item-desc');
    this.itemPrice = page.getByTestId('inventory-item-price');
    this.itemImage = page.locator('.inventory_details_img');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.removeButton = page.getByTestId('remove');
    this.backToProductsButton = page.getByTestId('back-to-products');
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async removeFromCart() {
    await this.removeButton.click();
  }

  async goBackToCatalog() {
    await this.backToProductsButton.click();
  }
}
