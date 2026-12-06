import { By, PageElement } from '@serenity-js/web';

export class LoginUI {
  static username = () =>
    PageElement.located(By.xpath('//input[@data-test="username"]')).describedAs('user field');

  static password = () =>
    PageElement.located(By.xpath('//input[@data-test="password"]')).describedAs('password field');

  static loginButton = () =>
    PageElement.located(By.xpath('//input[@data-test="login-button"]')).describedAs('login button');
}
