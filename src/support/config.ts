import 'dotenv/config';

export const config = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  headless: process.env.HEADLESS !== 'false',
  timeout: 30_000,
};