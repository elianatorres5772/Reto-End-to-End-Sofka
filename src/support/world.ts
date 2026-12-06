import {
  AfterAll,
  Before,
  BeforeAll,
  IWorldOptions,
  setDefaultTimeout,
  setWorldConstructor,
  World,
} from '@cucumber/cucumber';
import { Actor, actorCalled, Cast, engage, TakeNotes } from '@serenity-js/core';
import { BrowseTheWebWithPlaywright } from '@serenity-js/playwright';
import { Browser, chromium } from 'playwright';
import { config } from './config';

let browser: Browser;

class Actors implements Cast {
  constructor(private readonly browser: Browser) {}

  prepare(actor: Actor): Actor {
    return actor.whoCan(
      BrowseTheWebWithPlaywright.using(this.browser, {}, {
        defaultNavigationTimeout: config.timeout,
        defaultTimeout: config.timeout,
      }),
      TakeNotes.usingAnEmptyNotepad(),
    );
  }
}

setDefaultTimeout(config.timeout * 2);

BeforeAll(async () => {
  browser = await chromium.launch({ headless: config.headless });
});

Before(() => {
  engage(new Actors(browser));
});

AfterAll(async () => {
  await browser?.close();
});

export class CustomWorld extends World {
  constructor(options: IWorldOptions) {
    super(options);
  }

  get actor(): Actor {
    return actorCalled('Customer');
  }
}

setWorldConstructor(CustomWorld);
