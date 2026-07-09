const BasePage = require('./BasePage');

class DestinationPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async selectDestination(country = 'France') {
    console.log('Entering destination...');
    await this.safeWait(3000);

    console.log(`Current URL: ${this.page.url()}`);

    // Wait for the heading to confirm we're on the destination page
    try {
      await this.page.getByRole('heading', { name: 'Where are you travelling to?' }).waitFor({
        state: 'visible',
        timeout: 30000
      });
      console.log('✓ Destination page loaded');
    } catch (error) {
      console.log('Heading not found, but continuing...');
    }

    // Find and interact with the destination combobox
    console.log('Looking for destination combobox...');

    const destinationCombobox = this.page.getByRole('combobox', { name: 'Enter your destination(s)' });

    // Wait for combobox to be visible and click it to focus
    await destinationCombobox.waitFor({ state: 'visible', timeout: 30000 });
    await destinationCombobox.scrollIntoViewIfNeeded();
    await this.safeWait(500);

    console.log('Clicking combobox to focus...');
    await destinationCombobox.click({ timeout: 10000 });
    await this.safeWait(1000);

    // Type the destination (lowercase) to filter options
    console.log(`Typing "${country.toLowerCase()}" into combobox...`);
    await destinationCombobox.fill(country.toLowerCase());
    console.log('✓ Typed destination');

    await this.safeWait(2000); // Wait for autocomplete dropdown to appear

    // Wait for and select the country option
    console.log('Waiting for country options to appear...');

    // Select the country option (":has-text()" is Playwright-only and won't work
    // inside page.evaluate, so we filter by textContent instead)
    await this.page.evaluate(c => {
      const opt = [...document.querySelectorAll('[role="option"], li[id*="option"]')]
        .find(el => el.textContent.toLowerCase().includes(c.toLowerCase()));
      if (opt) opt.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
    }, country);
    await this.safeWait(1000);

    // Dismiss the dropdown so the continue button is not obscured
    await this.page.evaluate(() => document.activeElement && document.activeElement.blur());
    await this.safeWait(1000);

    // Continue button — plain CSS id instead of the XPath locator
    await this.safeWaitForSelector('#travelling-to-page-submit-button', 30000);
    await this.safeClick('#travelling-to-page-submit-button');
    console.log('✓ Clicked continue button');
  }
}

module.exports = DestinationPage;
