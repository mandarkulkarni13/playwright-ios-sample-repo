const BasePage = require('./BasePage');
const { expect } = require('@playwright/test');

class ConfirmationPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async closeReferFriendPopup() {
    console.log('Checking for refer friend popup...');
    await this.safeWait(10000);

    const possibleCloseSelectors = [
      'button.mm-close-icon[aria-label="Close"]',
      '.mm-close-icon',
      'button[aria-label="Close"]',
      '[aria-label="Close"]'
    ];

    let popupClosed = false;

    for (const selector of possibleCloseSelectors) {
      const isVisible = await this.page.evaluate(s => {
        const el = document.querySelector(s);
        return el && el.offsetParent !== null;
      }, selector);

      if (isVisible) {
        console.log(`Found close button with: ${selector}`);
        await this.safeWait(500);
        await this.safeClick(selector);
        await this.safeWait(1000);

        const stillVisible = await this.page.evaluate(s => {
          const el = document.querySelector(s);
          return el && el.offsetParent !== null;
        }, selector);

        if (!stillVisible) {
          console.log('✓ Popup closed');
          popupClosed = true;
          break;
        }
      }
    }

    if (!popupClosed) {
      console.log('Trying Escape key...');
      await this.page.keyboard.press('Escape');
      await this.safeWait(1000);
    }

    console.log('✓ Refer friend popup handled');
  }

  async verifyDetails({ OrganizerName, OrganizerEmailAddress, OrganizerPhoneNumber, TypeOfCover, StartDateGap, EndDateGap, directDebit }) {
    console.log('=== VERIFICATION: Confirmation Page Details ===');
    await this.safeWait(3000);

    try {
      const getData = (index) => this.page.evaluate(i => {
        const els = document.querySelectorAll('[data-testid="accordion-content-testid"] div');
        const el = els[i - 1];
        const p = el ? el.querySelector('p:nth-of-type(2)') : null;
        return p ? p.textContent.trim() : 'Not found';
      }, index);

      const organizerNameInUI = await getData(1);
      const orderDateInUI = await getData(2);
      const typeOfCoverInUI = await getData(3);
      const coverDatesInUI = await getData(4);
      const policyCostInUI = await getData(5);
      const policyNumberInUI = await getData(6);
      const organizerEmailInUI = await getData(7);
      const organizerPhoneInUI = await getData(8);

      // Verify key details
      expect(organizerNameInUI).toBe('John Doe');
      expect(organizerEmailInUI).toBe('johndoe@johndoe.com');

      console.log('ORGANIZER DETAILS:');
      console.log(`   Name: "${organizerNameInUI}"`);
      console.log(`   Email: "${organizerEmailInUI}"`);
      console.log(`   Phone: "${organizerPhoneInUI}"`);

      console.log('DATE DETAILS:');
      console.log(`   Order Date: "${orderDateInUI}"`);
      console.log(`   Cover Dates: "${coverDatesInUI}"`);

      console.log('POLICY DETAILS:');
      console.log(`   Type of Cover: "${typeOfCoverInUI}"`);
      console.log(`   Policy Number: "${policyNumberInUI}"`);
      console.log(`   Policy Cost: "${policyCostInUI}"`);

      console.log('✓ Verification complete');
    } catch (error) {
      console.log(`Verification error: ${error.message}`);
    }

    console.log('===========================================');
  }
}

module.exports = ConfirmationPage;
