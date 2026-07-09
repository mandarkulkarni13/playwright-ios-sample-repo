const BasePage = require('./BasePage');

class OrganizerDetailsPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async fillOrganizerDetails() {
    console.log('Filling organizer details...');
    await this.safeWait(2000);

    // Select title (Mr)
    console.log('Selecting title...');
    await this.safeWaitForSelector('[data-testid="personal-status-dropdown"]', 30000);
    await this.safeClick('[data-testid="personal-status-dropdown"]');
    await this.safeWait(500);
    await this.safeWaitForSelector('li[data-key="Mr"]', 10000);
    await this.safeClick('li[data-key="Mr"]');
    console.log('✓ Selected "Mr"');

    // Fill first name
    await this.page.locator('[data-testid="first-name-organiser-input"]').fill('John');
    console.log('✓ Filled first name');

    // Fill last name
    await this.page.locator('[data-testid="last-name-organiser-input"]').fill('Doe');
    console.log('✓ Filled last name');

    // Fill date of birth
    await this.page.locator('[data-testid="day-input"]').fill('10');
    await this.page.keyboard.press('Tab');
    await this.page.locator('[data-testid="month-input"]').fill('03');
    await this.page.keyboard.press('Tab');
    await this.page.locator('[data-testid="year-input"]').fill('1990');
    console.log('✓ Filled date of birth');

    // Click enter manually for address
    await this.safeWaitForSelector('#enterManuallyButton', 30000);
    await this.safeClick('#enterManuallyButton');
    console.log('✓ Clicked enter manually');

    await this.safeWait(1000);

    // Fill address details
    await this.safeWaitForSelector('#addressLineOne-input', 30000);
    await this.page.locator('#addressLineOne-input').fill('Britannia House');
    await this.page.keyboard.press('Tab');
    await this.page.locator('#addressLineTwo-input').fill('Rushmills');
    await this.page.keyboard.press('Tab');
    await this.page.locator('#selectCity-input').fill('Northampton');
    await this.page.keyboard.press('Tab');
    await this.page.locator('#postcodePlaceholder-input').fill('NN47YB');
    console.log('✓ Filled address');

    await this.safeWait(1000);

    // Select medical questions - No
    await this.safeClick('[data-testid="organiser-main-buttons-group-1"]');
    console.log('✓ Answered medical question 1');

    await this.safeClick('[data-testid="organiser-buttons-group-2"]');
    console.log('✓ Answered medical question 2');

    await this.safeWait(1000);

    // Click continue
    await this.safeClick('[data-testid="organiser-page-submit-button"]');
    console.log('✓ Submitted organizer details');
  }
}

module.exports = OrganizerDetailsPage;
