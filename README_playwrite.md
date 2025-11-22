# Ezra Test Automation

Playwright test automation suite for the Ezra platform using Page Object Model (POM) pattern.

## Project Structure

```
ezra-test/
├── pages/              # Page Object Model classes
│   ├── BasePage.ts     # Base page with common functionality
│   ├── LoginPage.ts    # Login page interactions
│   ├── BookingPage.ts  # Booking page interactions
│   ├── ScheduleScanPage.ts  # Schedule scan page interactions
│   └── ReserveAppointmentPage.ts  # Reserve appointment page interactions
├── tests/              # Test specifications
│   ├── test-case-1-part1.spec.ts
│   ├── test-case-1-part2.spec.ts
│   ├── test-case-2.spec.ts
│   └── test-case-3.spec.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

Run all tests:
```bash
npm test
```

Run tests in headed mode (see browser):
```bash
npm run test:headed
```

Run tests in debug mode:
```bash
npm run test:debug
```

Run tests with UI mode:
```bash
npm run test:ui
```

View test report:
```bash
npm run test:report
```

## Test Cases

### Test Case 1 - Part 1
Tests the booking flow with a date of birth (2005) that disables the "Heart & Lungs CT Scan" card.

### Test Case 1 - Part 2
Tests the booking flow with a date of birth (1975) that enables all cards, selecting MRI Scan and continuing to the schedule page.

### Test Case 2
Tests the schedule scan flow: selecting a center, choosing a date from the calendar, selecting a time slot, and navigating to the reserve appointment page.

### Test Case 3
Tests the reserve appointment page: verifying payment method options (Card, Google Pay, Bank, Affirm), summary section elements (package, location, date, time, total), promo code input, and navigation to Affirm checkout.

## Page Object Model

The project uses the Page Object Model pattern for maintainability and scalability:

- **BasePage**: Common functionality shared across all pages
- **LoginPage**: Handles login interactions
- **BookingPage**: Handles booking form interactions
- **ScheduleScanPage**: Handles schedule scan page interactions (center selection, calendar, time slots)
- **ReserveAppointmentPage**: Handles reserve appointment page interactions (payment methods, summary section, navigation)

## Configuration

The `playwright.config.ts` file contains:
- Base URL: `https://myezra-staging.ezra.com`
- Test directory: `./tests`
- Browser configurations: Chromium, Firefox, WebKit
- Screenshot and video capture on failure

