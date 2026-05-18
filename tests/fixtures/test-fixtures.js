import { test as base, expect } from '@playwright/test';
import { PlaywrightHomePage } from '../pages/playwright-home.page.js';

export const test = base.extend({
  playwrightHomePage: async ({ page }, use) => {
    const homePage = new PlaywrightHomePage(page);
    await use(homePage);
  },
});

export { expect };
