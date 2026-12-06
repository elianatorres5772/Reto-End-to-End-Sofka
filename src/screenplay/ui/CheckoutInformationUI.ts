import { By, PageElement } from '@serenity-js/web';

export class CheckoutInformationUI {
  static firstName = () =>
    PageElement.located(By.xpath('//input[@data-test="firstName"]')).describedAs('first name field');

  static lastName = () =>
    PageElement.located(By.xpath('//input[@data-test="lastName"]')).describedAs('last name field');

  static postalCode = () =>
    PageElement.located(By.xpath('//input[@data-test="postalCode"]')).describedAs('postal code field');

  static continueButton = () =>
    PageElement.located(By.xpath('//input[@data-test="continue"]')).describedAs('continue button');
}