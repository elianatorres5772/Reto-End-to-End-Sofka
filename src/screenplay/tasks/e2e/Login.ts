import { Task, Wait } from '@serenity-js/core';
import { Click, Enter, isVisible } from '@serenity-js/web';
import { LoginUI } from '../../ui/LoginUI';

export const Login = {
  withCredentials: (username: string, password: string) =>
    Task.where(`#actor inicia sesión como ${username}`,
      Enter.theValue(username).into(LoginUI.username()),
      Enter.theValue(password).into(LoginUI.password()),
      Click.on(LoginUI.loginButton()),
      Wait.until(LoginUI.cardVisible(), isVisible()),
    ),
};