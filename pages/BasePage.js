// BrowserStack-compatible wait function
const safeWait = (timeout) => new Promise(resolve => setTimeout(resolve, timeout));

// Robust wait helper with retry logic for flaky elements
async function waitForElementWithRetry(page, selector, options = {}) {
  const maxRetries = options.retries || 3;
  const timeout = options.timeout || 60000;
  const retryDelay = options.retryDelay || 2000;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Attempt ${attempt}/${maxRetries}: Waiting for ${selector}`);
      const locator = typeof selector === 'string'
        ? page.locator(selector)
        : selector;

      await locator.waitFor({
        state: options.state || 'visible',
        timeout: timeout
      });

      console.log(`✓ Element found: ${selector}`);
      return locator;
    } catch (error) {
      if (attempt === maxRetries) {
        console.error(`✗ Failed after ${maxRetries} attempts: ${selector}`);
        throw error;
      }
      console.log(`Retry ${attempt} failed, waiting ${retryDelay}ms before retry...`);
      await safeWait(retryDelay);
    }
  }
}

class BasePage {
  constructor(page) {
    this.page = page;
    this.appURL = new URL("https://quote.staysure.co.uk/");
    this.appDomain = this.appURL.hostname;
  }

  async isIOS() {
    if (this._isIOS === undefined) {
      const ua = await this.page.evaluate(() => navigator.userAgent);
      this._isIOS = /iPhone|iPad/i.test(ua);
    }
    return this._isIOS;
  }

  async safeWait(timeout) {
    return new Promise(resolve => setTimeout(resolve, timeout));
  }

  async safeWaitForSelector(selector, timeoutMs = 30000) {
    if (!(await this.isIOS())) {
      return this.page.waitForSelector(selector, { timeout: 30000 });
    }
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      if (await this.page.evaluate(s => !!document.querySelector(s), selector)) return true;
      await safeWait(1000);
    }
    throw new Error(`Timed out waiting for ${selector}`);
  }

  async safeClick(selector) {
    if (!(await this.isIOS())) {
      return this.page.locator(selector).click();
    }
    const r = await this.page.evaluate(s => {
      const el = document.querySelector(s);
      if (!el) return 'NOT_FOUND';
      el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
      return 'CLICKED';
    }, selector);
    if (r !== 'CLICKED') throw new Error(`safeClick: ${selector} ${r}`);
  }

  async waitForElementWithRetry(selector, options = {}) {
    return waitForElementWithRetry(this.page, selector, options);
  }
}

module.exports = BasePage;
