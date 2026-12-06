import { Task , Wait} from '@serenity-js/core';
import { CartUI } from '../../ui/CartUI';
import { isVisible, Click, Text } from '@serenity-js/web';
import { InventoryUI } from '../../ui/InventoryUI';
import { equals } from '@serenity-js/assertions';


export const OpenCart = {
open: () =>
    Task.where(`#actor opens the cart`,
      Click.on(InventoryUI.cartLink()),
      Wait.until(Text.of(CartUI.title()), equals('Your Cart')),
      Wait.until(CartUI.cartList(), isVisible()),
    ),
};