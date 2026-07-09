const BasePage = require('./BasePage');

class MedicalTreatmentsPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async completeMedicalTreatments() {
    console.log('Completing medical treatments...');
    await this.safeWait(2000);

    // Select "No" for treatments
    await this.safeWaitForSelector('[data-testid="medical-treatments-buttons-group-2"]', 30000);
    await this.safeClick('[data-testid="medical-treatments-buttons-group-2"]');
    console.log('✓ Answered medical treatments');

    await this.safeWait(1000);

    // Click continue
    await this.safeWaitForSelector('[data-testid="medical-treatments-page-submit-button"]', 30000);
    await this.safeClick('[data-testid="medical-treatments-page-submit-button"]');
    console.log('✓ Submitted medical treatments');

    await this.safeWait(1000);

    // Press Enter to confirm
    await this.page.keyboard.press('Enter');
    await this.safeWait(1000);

    console.log('✓ Medical treatments completed');
  }
}

module.exports = MedicalTreatmentsPage;
