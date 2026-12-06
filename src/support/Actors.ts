import { Actor, Cast, TakeNotes } from '@serenity-js/core';
import { BrowseTheWebWithPlaywright } from '@serenity-js/playwright';
import { Browser } from 'playwright';
import { config } from './config';

export class Actors implements Cast {
  constructor(private readonly browser: Browser) {}

  prepare(actor: Actor): Actor {
    return actor.whoCan(
      BrowseTheWebWithPlaywright.using(this.browser, { baseURL: config.baseUrl }, {
        defaultNavigationTimeout: config.timeout,
        defaultTimeout: config.timeout,
      }),
      TakeNotes.usingAnEmptyNotepad(),
    );
  }
}