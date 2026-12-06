import { Question } from '@serenity-js/core';
import { Text } from '@serenity-js/web';
import { Product } from '../models/Product';
import { CheckoutOverviewUI } from '../ui/CheckoutOverviewUI';

export const OverviewProducts = {
  displayed: () =>
    Question.about('products in the order overview', async (actor) => {
      const names = await actor.answer(Text.ofAll(CheckoutOverviewUI.itemNames()));
      return names.map((name) => new Product(name.trim()));
    }),
};
