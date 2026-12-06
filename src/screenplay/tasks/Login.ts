import { Task, Wait } from '@serenity-js/core';
import { Click, Enter, isVisible } from '@serenity-js/web';
import { InventoryUI } from '../ui/InventoryUI';
import { LoginUI } from '../ui/LoginUI';

export const Login = {
  withCredentials: (username: string, password: string) =>
    Task.where(`#actor logs in as ${username}`,
      Enter.theValue(username).into(LoginUI.username()),
      Enter.theValue(password).into(LoginUI.password()),
      Click.on(LoginUI.loginButton()),
      Wait.until(InventoryUI.inventoryList(), isVisible()),
    ),
};
