import { expect } from '@playwright/test';

/** @param {import('@playwright/test').Page} page */
export async function expectPageTitle(page, pattern) {
  await expect(page).toHaveTitle(pattern);
}
