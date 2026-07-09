const BasePage = require('./BasePage');

class ContactDetailsPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async fillContactDetails() {
    console.log('Filling contact details...');
    await this.safeWait(2000);

    // Fill email
    await this.safeWaitForSelector('[data-testid="contact-email-input"]', 30000);
    await this.page.locator('[data-testid="contact-email-input"]').fill('johndoe@johndoe.com');
    console.log('✓ Filled email');

    await this.page.keyboard.press('Tab');

    // Fill mobile
    await this.page.locator('[data-testid="contact-mobile-input"]').fill('09876543210');
    console.log('✓ Filled mobile number');

    await this.page.keyboard.press('Tab');
    await this.safeWait(1000);

    // Click continue
    await this.safeWaitForSelector('[data-testid="contact-details-footer-page-submit-button"]', 30000);
    await this.safeClick('[data-testid="contact-details-footer-page-submit-button"]');
    console.log('✓ Submitted contact details');
  }
}

module.exports = ContactDetailsPage;
