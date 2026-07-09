const { test } = require('@playwright/test');
const HomePage = require('../pages/HomePage');
const DestinationPage = require('../pages/DestinationPage');
const CruisePage = require('../pages/CruisePage');
const TravelDatesPage = require('../pages/TravelDatesPage');
const CoverForPage = require('../pages/CoverForPage');
const OrganizerDetailsPage = require('../pages/OrganizerDetailsPage');
const ContactDetailsPage = require('../pages/ContactDetailsPage');
const MedicalConfirmationPage = require('../pages/MedicalConfirmationPage');
const MedicalTreatmentsPage = require('../pages/MedicalTreatmentsPage');
const QuotePage = require('../pages/QuotePage');
const ReviewPage = require('../pages/ReviewPage');
const PaymentPage = require('../pages/PaymentPage');
const ConfirmationPage = require('../pages/ConfirmationPage');

test.setTimeout(500000);

test.describe('Staysure Quote Journey - Single Trip to France', { tag: ['@ai', '@active'] }, () => {
  test('should complete single trip quote to France', async ({ page }) => {
    // Initialize page objects
    const homePage = new HomePage(page);
    const destinationPage = new DestinationPage(page);
    const cruisePage = new CruisePage(page);
    const travelDatesPage = new TravelDatesPage(page);
    const coverForPage = new CoverForPage(page);
    const organizerDetailsPage = new OrganizerDetailsPage(page);
    const contactDetailsPage = new ContactDetailsPage(page);
    const medicalConfirmationPage = new MedicalConfirmationPage(page);
    const medicalTreatmentsPage = new MedicalTreatmentsPage(page);
    const quotePage = new QuotePage(page);
    const reviewPage = new ReviewPage(page);
    const paymentPage = new PaymentPage(page);
    const confirmationPage = new ConfirmationPage(page);

    // Execute test flow
    await homePage.setupAndNavigate();
    await homePage.selectSingleTrip();
    await destinationPage.selectDestination('France');
    await cruisePage.selectCruise();
    await travelDatesPage.selectTravelDates();
    await coverForPage.selectCoverFor();
    await organizerDetailsPage.fillOrganizerDetails();
    await medicalConfirmationPage.completeMedicalConfirmation();
    await medicalTreatmentsPage.completeMedicalTreatments();
    await contactDetailsPage.fillContactDetails();
    await quotePage.selectPolicyAndSubmit('comprehensive');
    await reviewPage.proceedToPayment();
    // await paymentPage.enterCardDetailsAndSubmit();
    // await confirmationPage.closeReferFriendPopup();
    // await confirmationPage.verifyDetails({
    //   OrganizerName: 'John Doe',
    //   OrganizerEmailAddress: 'johndoe@johndoe.com',
    //   OrganizerPhoneNumber: '09876543210',
    //   TypeOfCover: 'Single Trip',
    //   StartDateGap: 10,
    //   EndDateGap: 15,
    //   directDebit: false
    // });
  });
});
