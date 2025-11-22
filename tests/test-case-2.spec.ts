import { test, expect } from '@playwright/test';
import { ScheduleScanPage } from '../pages/ScheduleScanPage';

/**
 * Test Case 2 - Part 1
 * Testing schedule scan flow: selecting center, date, and time slot
 */
test.describe('Test Case 2 - Part 1', () => {
  test('Schedule scan flow - Select center, date, and time slot', async ({ page }) => {
    const scheduleScanPage = new ScheduleScanPage(page);

    // Step 1: Go to https://myezra-staging.ezra.com/sign-up/schedule-scan
    await scheduleScanPage.goto();

    // Step 2: Verify that State dropdown box is available
    await scheduleScanPage.verifyStateDropdownAvailable();

    // Step 3: Verify that "Find Closest centers near me" link is available
    await scheduleScanPage.verifyFindClosestCentersLinkAvailable();

    // Step 4: Verify that at least one card is available
    await scheduleScanPage.verifyAtLeastOneCardAvailable();

    // Step 5: Verify that first card has "Recommended" tag, address text, "view on map" link
    await scheduleScanPage.verifyFirstCardElements();

    // Step 6: Verify that Continue button is disabled
    await scheduleScanPage.verifyContinueButtonDisabled();

    // Step 7: Verify that Back button is enabled
    await scheduleScanPage.verifyBackButtonEnabled();

    // Step 8: Click on first card
    await scheduleScanPage.clickFirstCard();

    // Step 9: Verify that Calendar section with current month loads into the page
    await scheduleScanPage.verifyCalendarSectionLoaded();

    // Step 10: Verify that past dates are grayed out and disabled
    await scheduleScanPage.verifyPastDatesDisabled();

    // Step 11: Verify that calendar has right arrow
    await scheduleScanPage.verifyCalendarRightArrow();

    // Step 12: Click on first enabled date on the calendar
    await scheduleScanPage.clickFirstEnabledDate();

    // Step 13: Verify that time slots section loads into the page
    await scheduleScanPage.verifyTimeSlotsSectionLoaded();

    // Step 14: Click one of the time slots
    await scheduleScanPage.clickTimeSlot(0);

    // Step 15: Verify that Continue button is enabled
    await scheduleScanPage.verifyContinueButtonEnabled();

    // Step 16: Click on Continue button
    await scheduleScanPage.clickContinue();

    // Step 17: Verify that page goes to https://myezra-staging.ezra.com/sign-up/reserve-appointment
    await scheduleScanPage.verifyReserveAppointmentPage();
  });
});

