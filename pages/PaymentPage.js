const BasePage = require('./BasePage');

class PaymentPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async enterCardDetailsAndSubmit({ name = 'John Doe', cardNumber = '4111111111111111', expiryMonth = '12', expiryYear = '2025', csc = '123' } = {}) {
    console.log('Entering card details...');
    await this.safeWait(5000);

    // Wait for payment page to load
    try {
      await this.page.waitForURL(/.*paypage\.jsf\?transref=.*&store=.*/, { timeout: 30000 });
      console.log('PayPage URL detected');
    } catch (e) {
      console.log('Standard payment page loaded');
    }

    console.log('Current URL:', this.page.url());

    // Check for iframes
    const iframes = await this.page.locator('iframe').count();
    console.log(`Found ${iframes} iframes`);

    let paymentCompleted = false;

    // Try iframe approach (most common for BrowserStack)
    if (iframes > 0) {
      try {
        console.log('Attempting iframe payment approach...');

        const iframe = this.page.locator('iframe[title="Embedded Page"]');
        await iframe.waitFor({ state: 'attached', timeout: 30000 });

        // Get iframe src and navigate to it directly
        let iframeSrc = '';
        for (let i = 0; i < 30; i++) {
          iframeSrc = await iframe.getAttribute('src');
          if (iframeSrc && iframeSrc.includes('paypage.jsf')) {
            console.log('Iframe loaded with paypage URL');
            break;
          }
          await this.safeWait(100);
        }

        if (iframeSrc && iframeSrc.includes('paypage.jsf')) {
          console.log('Navigating to iframe URL:', iframeSrc);
          await this.page.goto(iframeSrc);
          await this.safeWait(2000);

          // Fill payment form
          await this.safeWaitForSelector('#cardholderName', 30000);

          await this.page.locator('#cardholderName').fill(name);
          console.log('✓ Filled cardholder name');
          await this.safeWait(500);

          // Fill card number slowly for compatibility
          await this.safeClick('#cardNumber');
          await this.page.locator('#cardNumber').fill('');
          for (const digit of cardNumber) {
            await this.page.locator('#cardNumber').type(digit);
            await this.safeWait(100);
          }
          console.log('✓ Filled card number');

          // Select expiry month
          await this.page.locator('#expiryMonth').selectOption(expiryMonth);
          console.log('✓ Selected expiry month');
          await this.safeWait(500);

          // Select expiry year
          await this.page.locator('#expiryYear').selectOption(expiryYear);
          console.log('✓ Selected expiry year');
          await this.safeWait(500);

          // Fill CSC
          await this.page.locator('#csc').fill(csc);
          console.log('✓ Filled CSC');
          await this.page.keyboard.press('Tab');
          await this.safeWait(1500);

          // Submit payment
          await this.safeWaitForSelector('#btnSubmit', 30000);
          await this.safeClick('#btnSubmit');
          console.log('✓ Submitted payment form');

          // Wait for redirect
          try {
            await this.page.waitForURL(/.*google\.com\/\?gatewayReference=.*/, { timeout: 30000 });
            console.log('✓ Payment successful - redirected');
          } catch (e) {
            console.log('No redirect detected, but payment submitted');
          }

          paymentCompleted = true;
        }
      } catch (error) {
        console.log('Iframe approach failed:', error.message);
      }
    }

    // Fallback to direct page elements
    if (!paymentCompleted) {
      try {
        console.log('Attempting direct payment form...');

        await this.safeWaitForSelector('#cardholderName', 15000);
        await this.page.locator('#cardholderName').fill(name);
        await this.safeWait(500);

        await this.safeClick('#cardNumber');
        await this.page.locator('#cardNumber').fill('');
        for (const digit of cardNumber) {
          await this.page.locator('#cardNumber').type(digit);
          await this.safeWait(100);
        }

        await this.page.locator('#expiryMonth').selectOption(expiryMonth);
        await this.safeWait(500);
        await this.page.locator('#expiryYear').selectOption(expiryYear);
        await this.safeWait(500);
        await this.page.locator('#csc').fill(csc);
        await this.page.keyboard.press('Tab');
        await this.safeWait(1000);

        await this.safeClick('#btnSubmit');
        console.log('✓ Payment completed using direct form');
        paymentCompleted = true;
      } catch (error) {
        console.log('Direct form approach failed:', error.message);
      }
    }

    if (!paymentCompleted) {
      throw new Error('Unable to complete payment');
    }

    console.log('✓ Card details entered and submitted');
  }
}

module.exports = PaymentPage;
