import { By, PageElement } from '@serenity-js/web';

export class LoginUI {
  static username = () =>
    PageElement.located(By.id('user-name')).describedAs('user field');

  static password = () =>
    PageElement.located(By.id('password')).describedAs('password field');

  static loginButton = () =>
    PageElement.located(By.id('login-button')).describedAs('login button');

  static cardVisible  = () =>
    PageElement.located(By.xpath('//button[@id="add-to-cart-sauce-labs-backpack"]')).describedAs('add to cart button');
}
