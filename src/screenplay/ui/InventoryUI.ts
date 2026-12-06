import { By, PageElement } from '@serenity-js/web';

export class InventoryUI {
  static addToCartButtonOf = (productName: string) =>
    PageElement.located(
      By.xpath(
        `//div[@class="inventory_item"][.//div[contains(@class, "inventory_item_name")][normalize-space(.)="${productName}"]]//button[starts-with(@id, "add-to-cart")]`,
      ),
    ).describedAs(`add to cart button for ${productName}`);

  static cartLink = () =>
    PageElement.located(By.css('[data-test="shopping-cart-link"]')).describedAs('cart icon');
}
