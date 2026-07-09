const BasePage = require('./BasePage');

class CoverForPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async selectCoverFor() {
    console.log('Selecting cover for...');
    await this.safeWait(2000);

    await this.safeWaitForSelector('[data-testid="party-type-buttons-group-INDIVIDUAL"]', 30000);
    await this.safeClick('[data-testid="party-type-buttons-group-INDIVIDUAL"]');
    console.log('✓ Selected "Individual"');

    await this.safeWait(1000);

    await this.safeWaitForSelector('[data-testid="cover-for-footer-page-submit-button"]', 30000);
    await this.safeClick('[data-testid="cover-for-footer-page-submit-button"]');
    console.log('✓ Clicked continue button');
  }
}

module.exports = CoverForPage;
