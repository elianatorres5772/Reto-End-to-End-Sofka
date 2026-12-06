import { Given } from '@cucumber/cucumber';
import { CustomWorld } from '../../../src/support/world';
import { OpenSauceDemo } from '../../../src/screenplay/tasks/e2e/OpenSauceDemo';
import { Login } from '../../../src/screenplay/tasks/e2e/Login';

Given('the user opens SauceDemo', async function (this: CustomWorld) {
  await this.actor.attemptsTo(OpenSauceDemo.homePage());
});

Given(
  'logs in with username {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await this.actor.attemptsTo(Login.withCredentials(username, password));
  },
);
