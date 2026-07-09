const BasePage = require('./BasePage');

class MedicalConfirmationPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async completeMedicalConfirmation() {
    console.log('Completing medical confirmation...');
    await this.safeWait(2000);

    // Select "No" for medical conditions
    await this.safeWaitForSelector('#medical-confirmation-buttons-group-2', 30000);
    await this.safeClick('#medical-confirmation-buttons-group-2');
    console.log('✓ Answered medical confirmation');

    // Check for undiagnosed symptoms question
    await this.safeWait(1000);
    const hasUndiagnosed = await this.page.evaluate(() =>
      !!document.querySelector('#undiagnosed-medical-confirmation-buttons-group-2')
    );
    if (hasUndiagnosed) {
      await this.safeClick('#undiagnosed-medical-confirmation-buttons-group-2');
      console.log('✓ Answered undiagnosed symptoms question');
    }

    await this.safeWait(1000);

    // Click continue
    await this.safeWaitForSelector('[data-testid="medical-confirmation-page-submit-button"]', 30000);
    await this.safeClick('[data-testid="medical-confirmation-page-submit-button"]');
    console.log('✓ Submitted medical confirmation');
  }
}

module.exports = MedicalConfirmationPage;
