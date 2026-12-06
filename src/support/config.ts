import 'dotenv/config';

export const config = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  sauceUser: process.env.SAUCE_USER ?? 'standard_user',
  saucePassword: process.env.SAUCE_PASSWORD ?? 'secret_sauce',
  apiUrl: process.env.API_URL ?? 'https://api.demoblaze.com',
  headless: process.env.HEADLESS !== 'false',
  timeout: 30_000,
};