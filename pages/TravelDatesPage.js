const BasePage = require('./BasePage');

class TravelDatesPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async selectTravelDates() {
    console.log('Selecting travel dates...');
    await this.safeWait(2000);

    await this.safeWaitForSelector('[data-testid="travel-dates-page-submit-button"]', 30000);
    console.log('Travel dates page loaded, opening calendar...');

    await this.safeClick('#iconCompLibrary_calender_svg_id_');
    console.log('✓ Opened calendar');

    await this.safeWait(1000);

    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() + 10);
    const endDate = new Date(today);
    endDate.setDate(today.getDate() + 15);

    console.log(`Selecting start date: ${startDate.toLocaleDateString()}`);
    await this.selectCalendarDate(startDate);

    console.log(`Selecting end date: ${endDate.toLocaleDateString()}`);
    await this.selectCalendarDate(endDate);

    await this.safeClick('[data-testid="travel-dates-page-submit-button"]');
    console.log('✓ Travel dates selected and submitted');
  }

  async selectCalendarDate(targetDate) {
    const month = targetDate.toLocaleString('default', { month: 'long' });
    const year = targetDate.getFullYear();
    const day = targetDate.getDate();

    console.log(`Navigating to ${month} ${year}, day ${day}`);

    const calendarHeader = this.page.locator('.MuiPickersCalendarHeader-label');
    let attempts = 0;

    while (attempts < 12) {
      const currentMonthYear = await calendarHeader.textContent();
      const [currentMonth, currentYear] = currentMonthYear.split(' ');

      if (currentYear == year && currentMonth == month) {
        console.log(`✓ Reached target month: ${month} ${year}`);
        break;
      }

      const currentDate = new Date(`${currentMonth} 01, ${currentYear}`);
      const targetDateObj = new Date(`${month} 01, ${year}`);

      if (currentDate < targetDateObj) {
        await this.safeClick('button[title="Next month"]');
        console.log('→ Next month');
      } else {
        await this.safeClick('button[title="Previous month"]');
        console.log('← Previous month');
      }

      await this.safeWait(500);
      attempts++;
    }

    // Click the day via evaluate since CSS can't match by text content
    await this.page.evaluate(d => {
      const btn = [...document.querySelectorAll('button[role="gridcell"]')]
        .find(el => el.textContent.trim() === String(d));
      if (btn) btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
    }, day);
    console.log(`✓ Selected day ${day}`);
    await this.safeWait(500);
  }
}

module.exports = TravelDatesPage;
