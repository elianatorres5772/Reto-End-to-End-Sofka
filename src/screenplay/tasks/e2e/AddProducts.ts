import { Task } from '@serenity-js/core';
import { Click } from '@serenity-js/web';
import { InventoryUI } from '../../ui/InventoryUI';


export const AddProducts = {
  toCart: (products: string[]) =>
    Task.where(`#actor adds ${products.join(' and ')} to the cart`,
      ...products.map((name) => Click.on(InventoryUI.addToCartButtonOf(name))),
    ),
    
};