import { test, expect } from '@playwright/test';
import { ReserveAppointmentPage } from '../pages/ReserveAppointmentPage';

/**
 * Test Case 3: Reserve appointment
 * Testing the reserve appointment page: payment methods, summary section, and navigation to Affirm checkout
 */
test.describe('Test Case 3: Reserve appointment', () => {
  test('Reserve appointment flow - Verify payment methods and summary, navigate to Affirm', async ({ page }) => {
    const reserveAppointmentPage = new ReserveAppointmentPage(page);

    // Step 1: Go to https://myezra-staging.ezra.com/sign-up/reserve-appointment
    await reserveAppointmentPage.goto();

    // Step 2: Verify that "Choose a payment method" section is available
    await reserveAppointmentPage.verifyPaymentMethodSectionAvailable();

    // Step 3: Verify that "Choose a payment method" section has "Card" option
    await reserveAppointmentPage.verifyCardOptionAvailable();

    // Step 4: Verify that "Choose a payment method" section has "Google Pay" option
    await reserveAppointmentPage.verifyGooglePayOptionAvailable();

    // Step 5: Verify that "Choose a payment method" section has "Bank" option
    await reserveAppointmentPage.verifyBankOptionAvailable();

    // Step 6: Verify that "Choose a payment method" section has "Affirm" option
    await reserveAppointmentPage.verifyAffirmOptionAvailable();

    // Step 7: Verify that Chosen package, center location, date and time are available in the summary section
    await reserveAppointmentPage.verifySummarySectionElements();

    // Step 8: Verify that promo code text box is available
    await reserveAppointmentPage.verifyPromoCodeInputAvailable();

    // Step 9: Verify that Total amount is available in the summary section
    await reserveAppointmentPage.verifyTotalAmountAvailable();

    // Step 10: Verify that Continue button is enabled
    await reserveAppointmentPage.verifyContinueButtonEnabled();

    // Step 11: Verify that Back button is enabled
    await reserveAppointmentPage.verifyBackButtonEnabled();

    // Step 12: Click on Continue button
    await reserveAppointmentPage.clickContinue();

    // Step 13: Verify that page goes to https://sandbox.affirm.com/products/checkout
    await reserveAppointmentPage.verifyAffirmCheckoutPage();
  });
});

