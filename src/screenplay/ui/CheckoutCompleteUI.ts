import { By, PageElement } from '@serenity-js/web';

export class CheckoutCompleteUI {
  static header = () =>
    PageElement.located(By.xpath('//h2[@data-test="complete-header"]')).describedAs('confirmation message');
}