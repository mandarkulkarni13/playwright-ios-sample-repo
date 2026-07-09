const BasePage = require('./BasePage');

class QuotePage extends BasePage {
  constructor(page) {
    super(page);
  }

  async selectPolicyAndSubmit(packageType = 'basic') {
    console.log(`Selecting policy package: ${packageType}...`);
    await this.safeWait(3000);

    let targetSelector;

    if (packageType.trim().toLowerCase() === 'basic') {
      targetSelector = '[data-testid="cover-level-selection-0-card-select-button"]';
    } else if (packageType.trim().toLowerCase() === 'comprehensive') {
      targetSelector = '[data-testid="cover-level-selection-1-card-select-button"]';
    } else if (packageType.trim().toLowerCase() === 'signature') {
      targetSelector = '[data-testid="cover-level-selection-2-card-select-button"]';
    } else {
      console.log('Invalid package type, defaulting to basic');
      targetSelector = '[data-testid="cover-level-selection-0-card-select-button"]';
    }

    await this.safeWaitForSelector(targetSelector, 30000);

    // On mobile, scroll the package button into view
    const viewport = this.page.viewportSize();
    if (viewport && viewport.width <= 768) {
      console.log('Mobile viewport detected - scrolling into view');
      await this.page.evaluate(s => {
        const el = document.querySelector(s);
        if (el) el.scrollIntoView({ block: 'center' });
      }, targetSelector);
      await this.safeWait(1000);
    }

    await this.safeClick(targetSelector);
    console.log(`✓ Selected ${packageType} package`);

    await this.safeWait(2000);

    // Wait for loader to disappear
    try {
      await this.page.waitForFunction(
        () => !document.querySelector('#Loader'),
        { timeout: 10000 }
      );
      console.log('✓ Loader disappeared');
    } catch (error) {
      console.log('Loader not found or already gone');
    }

    // Click submit button
    await this.safeWaitForSelector('[data-testid="quote-submit-button"]', 30000);
    await this.safeClick('[data-testid="quote-submit-button"]');
    console.log('✓ Clicked quote submit button');
  }
}

module.exports = QuotePage;
