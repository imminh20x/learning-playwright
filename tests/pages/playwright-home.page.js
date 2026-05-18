import { URLS } from '../helpers/constants.js';
import { PlaywrightDocsPage } from './playwright-docs.page.js';

export class PlaywrightHomePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
  }

  async goto() {
    await this.page.goto(URLS.PLAYWRIGHT_HOME);
  }

  /** @returns {Promise<PlaywrightDocsPage>} */
  async clickGetStarted() {
    await this.getStartedLink.click();
    return new PlaywrightDocsPage(this.page);
  }
}
