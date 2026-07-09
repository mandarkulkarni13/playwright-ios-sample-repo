const BasePage = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
  }

  async setupAndNavigate() {
    console.log('Navigating to homepage...');

    await this.page.goto(this.appURL.toString(), {
      timeout: 120000
    });

    console.log('Page navigation completed, waiting for cookie banner...');

    await this.safeWaitForSelector('#onetrust-accept-btn-handler', 60000);
    console.log('Cookie banner visible, clicking accept...');
    await this.safeClick('#onetrust-accept-btn-handler');

    console.log('Cookie accepted, waiting for cover type buttons...');

    await this.safeWaitForSelector('[data-testid="cover-type-buttons-group-1"]', 60000);

    console.log('Setup and navigation complete');
  }

  async selectSingleTrip() {
    console.log('Clicking toggle button...');

    await this.safeWaitForSelector('#toggleButton-1', 60000);
    await this.safeClick('#toggleButton-1');

    console.log('Toggle clicked, waiting for load more button...');

    await this.safeWaitForSelector('#loadmoreButton-automate-test-id', 60000);
    await this.safeClick('#loadmoreButton-automate-test-id');

    console.log('Load more button clicked, waiting for content to load...');

    await this.safeWait(5000);

    console.log(`Current URL after load more: ${this.page.url()}`);
    console.log('Single trip selection complete');
  }
}

module.exports = HomePage;
