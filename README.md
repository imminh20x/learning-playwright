# 🎭 Learning Playwright

A learning repository designed for mastering end-to-end (E2E) testing with [Playwright](https://playwright.dev/). This project showcases best practices in structuring Playwright test suites using the **Page Object Model (POM)** pattern, custom **fixtures**, and **reusable helper functions**.

---

## 🚀 Getting Started

### 📋 Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ is recommended).

### 🛠️ Installation

1. Clone or open the repository.
2. Install the project dependencies:
   ```bash
   npm install
   ```
3. Install the required Playwright browsers:
   ```bash
   npx playwright install
   ```

---

## 📂 Project Structure

The project follows a clean, modular structure separating page actions, assertions, and specs:

```text
learning-playwright/
├── tests/
│   ├── fixtures/
│   │   └── test-fixtures.js      # Custom test fixture extending base test with page objects
│   ├── helpers/
│   │   ├── assertions.js         # Custom reusable assertions (e.g., page title verification)
│   │   └── constants.js          # Shared constants, URLs, and config data
│   ├── pages/
│   │   ├── playwright-home.page.js # Page Object Model for Playwright home page
│   │   └── playwright-docs.page.js # Page Object Model for Playwright documentation page
│   └── specs/
│       ├── example.spec.js       # Basic demonstration specs
│       └── ui-basic.spec.js      # Basic UI testing specs
├── playwright.config.js          # Playwright global configuration
└── package.json                  # Scripts and dependencies
```

---

## 🏃 Running Tests

The project includes pre-configured npm scripts to run tests in various modes:

### 1. Run all tests (headless)
Runs all specifications across chromium, firefox, and webkit in parallel:
```bash
npm test
```

### 2. Run tests with UI Mode
Launches the interactive Playwright UI Runner (highly recommended for development):
```bash
npm run test:ui
```

### 3. Run tests in headed mode
Runs all tests with visible browser windows:
```bash
npm run test:headed
```

### 4. Run tests only on Chromium
Restricts test execution to the Chromium browser project:
```bash
npm run test:chromium
```

### 5. View HTML Test Report
Opens the local HTML reporter showing details of the last test execution:
```bash
npm run report
```

---

## 🏗️ Architecture & Best Practices

This project implements key design patterns to keep test suites maintainable, clean, and scalable:

### 1. Page Object Model (POM)
Encapsulates page structure and user interactions. For instance, `playwright-home.page.js` defines locators and action methods (like clicking the "Get Started" link) for the homepage:
```javascript
export class PlaywrightHomePage {
  constructor(page) {
    this.page = page;
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
  }

  async goto() {
    await this.page.goto(URLS.PLAYWRIGHT_HOME);
  }

  async clickGetStarted() {
    await this.getStartedLink.click();
    return new PlaywrightDocsPage(this.page);
  }
}
```

### 2. Custom Fixtures
Instead of manually instantiating page objects in every test, a custom fixture extends Playwright's base test block in `test-fixtures.js`. The page objects are automatically injected:
```javascript
export const test = base.extend({
  playwrightHomePage: async ({ page }, use) => {
    const homePage = new PlaywrightHomePage(page);
    await use(homePage);
  },
});
```

This lets specs stay clean and concise:
```javascript
test('First Playwright test', async ({ page, playwrightHomePage }) => {
  await playwrightHomePage.goto();
  await expectPageTitle(page, /Playwright/);
  await expect(playwrightHomePage.getStartedLink).toBeVisible();
});
```

---

## 🛠️ Built With

* [Playwright](https://playwright.dev/) - Modern end-to-end testing for modern web apps.
* [Node.js](https://nodejs.org/) - JavaScript runtime.
