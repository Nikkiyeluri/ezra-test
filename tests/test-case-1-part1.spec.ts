import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BookingPage } from '../pages/BookingPage';

/**
 * Test Case 1 - Part 1
 * Testing booking flow with a date of birth that disables "Heart & Lungs CT Scan"
 */
test.describe('Test Case 1 - Part 1', () => {
  test('MRI Scan booking flow - Date of birth 2005 (CT Scan disabled)', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const bookingPage = new BookingPage(page);

    // Step 1: Login
    await loginPage.goto();
    await loginPage.login('test@test.com', 'test1234');

    // Step 2: Verify that it goes to home page: https://myezra-staging.ezra.com/
    await loginPage.verifyHomePage();

    // Step 3: Verify that "Book a scan" button is available in home page
    await loginPage.verifyBookScanButtonAvailable();

    // Step 4: Click on "Book a scan"
    await loginPage.clickBookScan();

    // Step 5: Verify that Date of birth text box and sex at birth dropdown are available
    await bookingPage.verifyFormElementsAvailable();

    // Step 6: Verify that Continue button is disabled
    await bookingPage.verifyContinueButtonDisabled();

    // Step 7: Enter date "01-01-2005"
    await bookingPage.enterDateOfBirth('01-01-2005');

    // Step 8: Verify that "Heart & Lungs CT Scan" titled card is disabled
    await bookingPage.verifyHeartLungsCTScanDisabled();
  });
});

