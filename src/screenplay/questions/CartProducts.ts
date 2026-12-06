import { Question } from '@serenity-js/core';
import { Text } from '@serenity-js/web';
import { CartUI } from '../ui/CartUI';

export const CartProducts = {
  displayed: () =>
    Question.about<string[]>('products in the cart', async (actor) => {
      const names = await actor.answer(Text.ofAll(CartUI.itemNames()));
      return names.map((name) => name.trim());
    }),
};
