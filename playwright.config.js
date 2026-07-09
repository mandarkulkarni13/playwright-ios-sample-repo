// This is a sample config for what users might be running locally
const config = {
  testDir: './tests',
  testMatch: '**/*.js',

  /* Maximum time one test can run for. */
  timeout: 600 * 1000, // 10 minutes for long E2E tests
  expect: {
    /**
     * Maximum time expect() should wait for the condition to be met.
     * For example in `await expect(locator).toHaveText();`
     */
    timeout: 30000, // Increased for BrowserStack mobile
  },

  /* Global timeout settings for all operations */
  use: {
    actionTimeout: 120000,        // 2 minutes for actions (clicks, fills, etc.)
    navigationTimeout: 120000,    // 2 minutes for page navigations
  },

  /* tests in parallel */
  workers: 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'line',
  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        channel: 'chrome',
        hasTouch: true,
        actionTimeout: 120000,        // 2 minutes for actions (clicks, fills, etc.)
        navigationTimeout: 120000,    // 2 minutes for page navigations
      },
    },
    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
        // Tells the WebKit engine on iOS to register touch listeners natively
        hasTouch: true,
        isMobile: true,
        // Optional: Set a specific mobile user agent if the site checks for it
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
        actionTimeout: 120000,        // 2 minutes for actions (clicks, fills, etc.)
        navigationTimeout: 120000,    // 2 minutes for page navigations
      },
    },
  ],
};

module.exports = config;
