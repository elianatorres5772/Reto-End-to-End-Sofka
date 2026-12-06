import { Task } from '@serenity-js/core';
import { Navigate } from '@serenity-js/web';
import { config } from '../../../support/config';

export const OpenSauceDemo = {
    homePage: () =>
        Task.where(
            '#actor opens the SauceDemo home page',
            Navigate.to(config.baseUrl),
        ),
};
