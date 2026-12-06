import { AfterAll, Before, BeforeAll, setDefaultTimeout } from '@cucumber/cucumber';
import { ArtifactArchiver, configure, engage } from '@serenity-js/core';
import { ConsoleReporter } from '@serenity-js/console-reporter';
import { SerenityBDDReporter } from '@serenity-js/serenity-bdd';
import { Photographer, TakePhotosOfInteractions } from '@serenity-js/web';
import { Browser, chromium } from 'playwright';
import { Actors } from './Actors';
import { config } from './config';

let browser: Browser;

setDefaultTimeout(config.timeout * 2);

configure({
  crew: [
    ArtifactArchiver.storingArtifactsAt(process.cwd(), 'target/site/serenity'),
    ConsoleReporter.forDarkTerminals(),
    Photographer.whoWill(TakePhotosOfInteractions),
    SerenityBDDReporter.fromJSON({ specDirectory: 'features' }),
  ],
});

BeforeAll(async () => {
  browser = await chromium.launch({ headless: config.headless });
});

Before(() => {
  engage(new Actors(browser));
});

AfterAll(async () => {
  await browser?.close();
});