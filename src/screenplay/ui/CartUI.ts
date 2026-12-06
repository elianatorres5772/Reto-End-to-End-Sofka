import { By, PageElement, PageElements } from '@serenity-js/web';


export class CartUI {
  static title = () =>
    PageElement.located(By.xpath('//span[@data-test="title"]')).describedAs('cart title');

  static cartList = () =>
    PageElement.located(By.xpath('//div[@data-test="cart-list"]')).describedAs('cart list');

  static itemNames = () =>
    PageElements.located(By.xpath('//div[@data-test="inventory-item-name"]')).describedAs('cart product names');

  static checkoutButton = () =>
    PageElement.located(By.xpath('//button[@data-test="checkout"]')).describedAs('checkout button');
}
