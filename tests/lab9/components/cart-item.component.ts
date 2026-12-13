import { type Locator } from '@playwright/test';

export class CartItem {
  readonly name: Locator;
  readonly price: Locator;
  readonly quantity: Locator;
  private readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.locator('.inventory_item_name');
    this.price = root.locator('.inventory_item_price');
    this.quantity = root.locator('.cart_quantity');
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }
}
