import { Question } from '@serenity-js/core';
import { Text } from '@serenity-js/web';
import { CartUI } from '../ui/CartUI';
import { Product } from '../models/Product';

export const CartProducts = {
  displayed: () =>
    Question.about('products in the cart', async (actor) => {
      const names = await actor.answer(Text.ofAll(CartUI.itemNames()));
      return names.map((name) => new Product(name.trim()));
    }),
};