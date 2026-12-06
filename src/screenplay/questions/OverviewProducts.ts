import { Question } from '@serenity-js/core';
import { Text } from '@serenity-js/web';
import { CheckoutOverviewUI } from '../ui/CheckoutOverviewUI';

export const OverviewProducts = {
  displayed: () =>
    Question.about<string[]>('products in the order overview', async (actor) => {
      const names = await actor.answer(Text.ofAll(CheckoutOverviewUI.itemNames()));
      return names.map((name) => name.trim());
    }),
};
