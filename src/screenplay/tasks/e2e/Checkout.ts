import { Task, Wait } from '@serenity-js/core';
import { equals } from '@serenity-js/assertions';
import { Click, Enter, Text } from '@serenity-js/web';
import { Customer } from '../../models/Customer';
import { CartUI } from '../../ui/CartUI';
import { CheckoutOverviewUI } from '../../ui/CheckoutOverviewUI';
import { CheckoutInformationUI } from '../../ui/CheckoutInformationUI';

export const Checkout = {
  withInformation: (customer: Customer) =>
    Task.where(`#actor checks out as ${customer.firstName} ${customer.lastName}`,
      Click.on(CartUI.checkoutButton()),
      Enter.theValue(customer.firstName).into(CheckoutInformationUI.firstName()),
      Enter.theValue(customer.lastName).into(CheckoutInformationUI.lastName()),
      Enter.theValue(customer.postalCode).into(CheckoutInformationUI.postalCode()),
      Click.on(CheckoutInformationUI.continueButton()),
      Wait.until(Text.of(CheckoutOverviewUI.title()), equals('Checkout: Overview')),
    ),
};
