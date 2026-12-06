import { Task,Wait } from '@serenity-js/core';
import { Click,  isVisible } from '@serenity-js/web';
import { CheckoutOverviewUI } from '../../ui/CheckoutOverviewUI';
import { CheckoutCompleteUI } from '../../ui/CheckoutCompleteUI';

export const FinishPurchase = {
  now: () =>
    Task.where('#actor finishes the purchase',
      Click.on(CheckoutOverviewUI.finishButton()),
      Wait.until(CheckoutCompleteUI.header(), isVisible()),
    ),
};