const BasePage = require('./BasePage');

class CruisePage extends BasePage {
  constructor(page) {
    super(page);
  }

  async selectCruise() {
    console.log('Selecting cruise option...');
    await this.safeWait(2000);

    await this.safeWaitForSelector('[data-testid="cruise-buttons-group-1"]', 30000);
    console.log('Cruise page loaded, selecting "No"...');

    await this.safeClick('[data-testid="cruise-buttons-group-1"]');
    console.log('✓ Selected "No" for cruise');

    await this.safeWait(1000);

    await this.safeWaitForSelector('[data-testid="cruise-page-submit-button"]', 30000);
    await this.safeClick('[data-testid="cruise-page-submit-button"]');
    console.log('✓ Clicked continue button');
  }
}

module.exports = CruisePage;
