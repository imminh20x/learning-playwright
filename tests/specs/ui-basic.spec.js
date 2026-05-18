import { test, expect } from '../fixtures/test-fixtures.js';
import { expectPageTitle } from '../helpers/assertions.js';

test('First Playwright test', async ({ page, playwrightHomePage }) => {
  await playwrightHomePage.goto();
  await expectPageTitle(page, /Playwright/);
  await expect(playwrightHomePage.getStartedLink).toBeVisible();

  const docsPage = await playwrightHomePage.clickGetStarted();
  await expect(docsPage.installationHeading).toBeVisible();
});
