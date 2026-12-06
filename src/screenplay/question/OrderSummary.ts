import { Answerable, Question } from '@serenity-js/core';
import { PageElement, Text } from '@serenity-js/web';
import { CheckoutOverviewUI } from '../ui/CheckoutOverviewUI';

const toCents = (amount: number) => Math.round(amount * 100);

const amountIn = (label: Answerable<PageElement>, description: string) =>
  Question.about(description, async (actor) => {
    const text = await actor.answer(Text.of(label));
    return Number(text.replace(/[^0-9.]/g, ''));
  });

export const OrderSummary = {
  subtotal: () => amountIn(CheckoutOverviewUI.subtotal(), 'order subtotal'),
  tax: () => amountIn(CheckoutOverviewUI.tax(), 'order tax'),
  total: () => amountIn(CheckoutOverviewUI.total(), 'order total'),

  totalInCents: () =>
    Question.about('order total in cents', async (actor) =>
      toCents(await actor.answer(OrderSummary.total())),
    ),

  expectedTotalInCents: () =>
    Question.about('subtotal plus tax in cents', async (actor) => {
      const subtotal = await actor.answer(OrderSummary.subtotal());
      const tax = await actor.answer(OrderSummary.tax());
      return toCents(subtotal + tax);
    }),
};