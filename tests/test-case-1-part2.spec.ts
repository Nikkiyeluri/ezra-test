import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BookingPage } from '../pages/BookingPage';

/**
 * Test Case 1 - Part 2
 * Testing booking flow with a date of birth that enables all cards, selecting MRI Scan
 */
test.describe('Test Case 1 - Part 2', () => {
  test('MRI Scan booking flow - Date of birth 1975 (All cards enabled)', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const bookingPage = new BookingPage(page);

    // Step 1: Login
    await loginPage.goto();
    await loginPage.login('test@test.com', 'test1234');

    // Step 2: Verify that "Book a scan" button is available
    await loginPage.verifyBookScanButtonAvailable();

    // Step 3: Click on "Book a scan"
    await loginPage.clickBookScan();

    // Step 4: Verify that Date of birth text box and sex at birth dropdown are available
    await bookingPage.verifyFormElementsAvailable();

    // Step 5: Enter date "01-01-1975"
    await bookingPage.enterDateOfBirth('01-01-1975');

    // Step 6: Verify that "Heart & Lungs CT Scan" titled card is enabled
    await bookingPage.verifyHeartLungsCTScanEnabled();

    // Step 7: Verify that all the four cards are active
    await bookingPage.verifyAllCardsActive();

    // Step 8: Select "MRI Scan" card
    await bookingPage.selectMRIScan();

    // Step 9: Verify that Continue button is enabled
    await bookingPage.verifyContinueButtonEnabled();

    // Step 10: Click Continue
    await bookingPage.clickContinue();

    // Step 11: Verify that it goes to the url "https://myezra-staging.ezra.com/sign-up/schedule-scan"
    await bookingPage.verifyUrl('https://myezra-staging.ezra.com/sign-up/schedule-scan');
  });
});

