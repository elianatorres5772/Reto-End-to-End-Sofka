import { By, PageElement, PageElements } from '@serenity-js/web';

export class CheckoutOverviewUI {
  static title = () =>
    PageElement.located(By.xpath('//span[@data-test="title"]')).describedAs('checkout overview title');

  static itemNames = () =>
    PageElements.located(By.xpath('//div[@data-test="inventory-item-name"]')).describedAs('overview product names');

  static subtotal = () =>
    PageElement.located(By.xpath('//div[@data-test="subtotal-label"]')).describedAs('subtotal');

  static tax = () =>
    PageElement.located(By.xpath('//div[@data-test="tax-label"]')).describedAs('tax');

  static total = () =>
    PageElement.located(By.xpath('//div[@data-test="total-label"]')).describedAs('total');

  static finishButton = () =>
    PageElement.located(By.xpath('//button[@data-test="finish"]')).describedAs('finish button');
}