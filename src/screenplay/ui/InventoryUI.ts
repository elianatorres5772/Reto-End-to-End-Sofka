import { By, PageElement } from '@serenity-js/web';

export class InventoryUI {
  static inventoryList = () =>
    PageElement.located(By.xpath('//div[@data-test="inventory-list"]')).describedAs('product catalog');

  static addToCartButtonOf = (productName: string) =>
    PageElement.located(
      By.xpath(
        `//div[@data-test="inventory-item"][.//div[@data-test="inventory-item-name"][normalize-space(.)="${productName}"]]//button`,
      ),
    ).describedAs(`add to cart button for ${productName}`);

  static cartLink = () =>
    PageElement.located(By.xpath('//a[@data-test="shopping-cart-link"]')).describedAs('cart icon');
}
