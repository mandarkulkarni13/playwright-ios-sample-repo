const BasePage = require('./BasePage');

class ReviewPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async proceedToPayment() {
    console.log('Proceeding to payment...');
    await this.safeWait(3000);

    // Multiple submit buttons exist on this page; find and click the visible one
    await this.page.evaluate(() => {
      const btns = document.querySelectorAll('[data-testid="review-page-submit-button"]');
      for (const btn of btns) {
        if (btn.offsetParent !== null) {
          btn.scrollIntoView({ block: 'center' });
          break;
        }
      }
    });
    await this.safeWait(500);

    await this.page.evaluate(() => {
      const btns = document.querySelectorAll('[data-testid="review-page-submit-button"]');
      for (const btn of btns) {
        if (btn.offsetParent !== null) {
          btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
          break;
        }
      }
    });
    console.log('✓ Clicked pay now button');

    console.log('✓ Proceeding to payment');
  }
}

module.exports = ReviewPage;
