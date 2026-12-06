import { DataTable, Given, Then, When } from '@cucumber/cucumber';
import { Actor, actorInTheSpotlight, notes } from '@serenity-js/core';
import { Ensure, equals, includes } from '@serenity-js/assertions';
import { Text } from '@serenity-js/web';
import { CartProducts } from '../../../src/screenplay/question/CartProducts';
import { Product } from '../../../src/screenplay/models/Product';
import { OpenSauceDemo } from '../../../src/screenplay/tasks/e2e/OpenSauceDemo';
import { Login } from '../../../src/screenplay/tasks/e2e/Login';
import { AddProducts } from '../../../src/screenplay/tasks/e2e/AddProducts';
import { OpenCart } from '../../../src/screenplay/tasks/e2e/OpenCart';
import { OrderSummary } from '../../../src/screenplay/question/OrderSummary';
import { FinishPurchase } from '../../../src/screenplay/tasks/e2e/FinishPurchase';
import { CheckoutCompleteUI } from '../../../src/screenplay/ui/CheckoutCompleteUI';
import { Customer } from '../../../src/screenplay/models/Customer';
import { Checkout } from '../../../src/screenplay/tasks/e2e/Checkout';
import { OverviewProducts } from '../../../src/screenplay/question/OverviewProducts';

interface PurchaseNotes {
  selectedProducts: string[];
}

Given('{actor} opens SauceDemo', async (actor: Actor) => {
  await actor.attemptsTo(OpenSauceDemo.homePage());
});

Given('{pronoun} logs in with username {string} and password {string}',
  async (actor: Actor, username: string, password: string) => {
    await actor.attemptsTo(Login.withCredentials(username, password));
  },
);

When('{pronoun} adds the following products to the cart:', async (actor: Actor, table: DataTable) => {
  const products = table.hashes().map((row) => row.product);

  await actor.attemptsTo(
    notes<PurchaseNotes>().set('selectedProducts', products),
    AddProducts.toCart(products),
  );
});

When('{pronoun} opens the cart', async (actor: Actor) =>
  actor.attemptsTo(
        OpenCart.open(),
  ));


  Then('{pronoun} should see the selected products in the cart', async (actor: Actor) => {
  const selected = await actor.answer(notes<PurchaseNotes>().get('selectedProducts'));
  const inCart = await actor.answer(CartProducts.displayed());

  await actor.attemptsTo(
    Ensure.that(Product.namesOf(inCart), equals(selected)),
  );
});

When('{pronoun} checks out with the following information:', async (actor: Actor, table: DataTable) => {
  await actor.attemptsTo(Checkout.withInformation(Customer.fromTable(table)));
});

Then('{pronoun} should see the selected products in the order overview', async (actor: Actor) => {
  const selected = await actor.answer(notes<PurchaseNotes>().get('selectedProducts'));
  const inOverview = await actor.answer(OverviewProducts.displayed());

  await actor.attemptsTo(
    Ensure.that(Product.namesOf(inOverview), equals(selected)),
  );
});


Then('the order total should be the subtotal plus tax', async () => {
  await actorInTheSpotlight().attemptsTo(
    Ensure.that(OrderSummary.totalInCents(), equals(OrderSummary.expectedTotalInCents())),
  );
});

When('{pronoun} finishes the purchase', async (actor: Actor) => {
  await actor.attemptsTo(FinishPurchase.now());
});

Then('{pronoun} should see the message {string}', async (actor: Actor, message: string) => {
  await actor.attemptsTo(
    Ensure.that(Text.of(CheckoutCompleteUI.header()).toUpperCase(), includes(message.toUpperCase())),
  );
});