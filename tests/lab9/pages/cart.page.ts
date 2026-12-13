import { type Page, type Locator } from '@playwright/test';
import { Header } from '../components/header.component';
import { SideMenu } from '../components/side-menu.component';
import { CartItem } from '../components/cart-item.component';

export class CartPage {
  readonly header: Header;
  readonly sideMenu: SideMenu;
  readonly items: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.locator('.primary_header'));
    this.sideMenu = new SideMenu(page.locator('.bm-menu-wrap'));
    this.items = page.locator('.cart_item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  async open(): Promise<void> {
    await this.page.goto('/cart.html');
  }

  item(name: string): CartItem {
    return new CartItem(this.items.filter({ hasText: name }));
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
