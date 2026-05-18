import { test, expect } from '../fixtures/test-fixtures.js';
import { expectPageTitle } from '../helpers/assertions.js';

test('has title', async ({ page, playwrightHomePage }) => {
  await playwrightHomePage.goto();
  await expectPageTitle(page, /Playwright/);
});

test('get started link', async ({ playwrightHomePage }) => {
  await playwrightHomePage.goto();

  const docsPage = await playwrightHomePage.clickGetStarted();
  await expect(docsPage.installationHeading).toBeVisible();
});
