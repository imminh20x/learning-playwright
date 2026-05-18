export class PlaywrightDocsPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.installationHeading = page.getByRole('heading', { name: 'Installation' });
  }
}
