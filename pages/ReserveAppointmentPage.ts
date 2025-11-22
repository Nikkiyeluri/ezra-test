import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * ReserveAppointmentPage class handles all interactions with the reserve appointment page
 */
export class ReserveAppointmentPage extends BasePage {
  // Locators
  readonly paymentMethodSection: Locator;
  readonly cardOption: Locator;
  readonly googlePayOption: Locator;
  readonly bankOption: Locator;
  readonly affirmOption: Locator;
  readonly summarySection: Locator;
  readonly promoCodeInput: Locator;
  readonly continueButton: Locator;
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page);
    // Payment method section
    this.paymentMethodSection = page.locator('[class*="payment"], [data-testid*="payment"], section:has-text("payment method"), [class*="payment-method"]');
    // Payment method options
    this.cardOption = page.locator('text="Card", [class*="card"][class*="payment"], [data-testid*="card"], button:has-text("Card"), label:has-text("Card")');
    this.googlePayOption = page.locator('text="Google Pay", text=/google.*pay/i, [class*="google"], [data-testid*="google"], button:has-text("Google Pay"), label:has-text("Google Pay")');
    this.bankOption = page.locator('text="Bank", [class*="bank"], [data-testid*="bank"], button:has-text("Bank"), label:has-text("Bank")');
    this.affirmOption = page.locator('text="Affirm", [class*="affirm"], [data-testid*="affirm"], button:has-text("Affirm"), label:has-text("Affirm")');
    // Summary section
    this.summarySection = page.locator('[class*="summary"], [data-testid*="summary"], section:has-text("summary"), [class*="order-summary"]');
    // Promo code input
    this.promoCodeInput = page.locator('input[type="text"][placeholder*="promo" i], input[type="text"][placeholder*="code" i], input[name*="promo" i], input[name*="code" i], input[id*="promo" i]');
    // Buttons
    this.continueButton = page.locator('button:has-text("Continue"), button[type="submit"]:has-text("Continue")');
    this.backButton = page.locator('button:has-text("Back"), a:has-text("Back"), button[aria-label*="back" i]');
  }

  /**
   * Navigate to the reserve appointment page
   */
  async goto(): Promise<void> {
    await this.page.goto('/sign-up/reserve-appointment');
    await this.waitForLoad();
  }

  /**
   * Verify that "Choose a payment method" section is available
   */
  async verifyPaymentMethodSectionAvailable(): Promise<void> {
    await this.paymentMethodSection.waitFor({ state: 'visible' });
  }

  /**
   * Verify that "Choose a payment method" section has "Card" option
   */
  async verifyCardOptionAvailable(): Promise<void> {
    const cardOption = this.paymentMethodSection.locator('text="Card", [class*="card"], [data-testid*="card"], button:has-text("Card"), label:has-text("Card")').first();
    await cardOption.waitFor({ state: 'visible' });
  }

  /**
   * Verify that "Choose a payment method" section has "Google Pay" option
   */
  async verifyGooglePayOptionAvailable(): Promise<void> {
    const googlePayOption = this.paymentMethodSection.locator('text="Google Pay", text=/google.*pay/i, [class*="google"], [data-testid*="google"], button:has-text("Google Pay"), label:has-text("Google Pay")').first();
    await googlePayOption.waitFor({ state: 'visible' });
  }

  /**
   * Verify that "Choose a payment method" section has "Bank" option
   */
  async verifyBankOptionAvailable(): Promise<void> {
    const bankOption = this.paymentMethodSection.locator('text="Bank", [class*="bank"], [data-testid*="bank"], button:has-text("Bank"), label:has-text("Bank")').first();
    await bankOption.waitFor({ state: 'visible' });
  }

  /**
   * Verify that "Choose a payment method" section has "Affirm" option
   */
  async verifyAffirmOptionAvailable(): Promise<void> {
    const affirmOption = this.paymentMethodSection.locator('text="Affirm", [class*="affirm"], [data-testid*="affirm"], button:has-text("Affirm"), label:has-text("Affirm")').first();
    await affirmOption.waitFor({ state: 'visible' });
  }

  /**
   * Verify that Chosen package, center location, date and time are available in the summary section
   */
  async verifySummarySectionElements(): Promise<void> {
    await this.summarySection.waitFor({ state: 'visible' });
    
    const summaryText = await this.summarySection.textContent();
    if (!summaryText) {
      throw new Error('Summary section is empty');
    }

    // Check for package information (could be "MRI Scan", "Package", etc.)
    const hasPackage = summaryText.toLowerCase().includes('package') || 
                       summaryText.toLowerCase().includes('scan') ||
                       summaryText.toLowerCase().includes('mri');
    
    // Check for location/center information
    const hasLocation = summaryText.toLowerCase().includes('location') ||
                       summaryText.toLowerCase().includes('center') ||
                       summaryText.toLowerCase().includes('address') ||
                       /\d+.*(street|st|avenue|ave|road|rd)/i.test(summaryText);
    
    // Check for date information
    const hasDate = /\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}/.test(summaryText) ||
                    summaryText.toLowerCase().includes('date') ||
                    /(january|february|march|april|may|june|july|august|september|october|november|december)/i.test(summaryText);
    
    // Check for time information
    const hasTime = /\d{1,2}:\d{2}\s*(am|pm)/i.test(summaryText) ||
                    /\d{1,2}:\d{2}/.test(summaryText) ||
                    summaryText.toLowerCase().includes('time');

    if (!hasPackage) {
      throw new Error('Summary section does not contain package information');
    }
    if (!hasLocation) {
      throw new Error('Summary section does not contain center location information');
    }
    if (!hasDate) {
      throw new Error('Summary section does not contain date information');
    }
    if (!hasTime) {
      throw new Error('Summary section does not contain time information');
    }
  }

  /**
   * Verify that promo code text box is available
   */
  async verifyPromoCodeInputAvailable(): Promise<void> {
    await this.promoCodeInput.waitFor({ state: 'visible' });
  }

  /**
   * Verify that Total amount is available in the summary section
   */
  async verifyTotalAmountAvailable(): Promise<void> {
    await this.summarySection.waitFor({ state: 'visible' });
    
    const summaryText = await this.summarySection.textContent();
    if (!summaryText) {
      throw new Error('Summary section is empty');
    }

    // Check for total amount (could be "$", "Total", "Amount", etc.)
    const hasTotal = summaryText.toLowerCase().includes('total') ||
                     summaryText.toLowerCase().includes('amount') ||
                     /\$\d+/.test(summaryText) ||
                     /\d+\.\d{2}/.test(summaryText);

    if (!hasTotal) {
      throw new Error('Summary section does not contain total amount information');
    }
  }

  /**
   * Verify that Continue button is enabled
   */
  async verifyContinueButtonEnabled(): Promise<void> {
    await expect(this.continueButton).toBeEnabled();
  }

  /**
   * Verify that Back button is enabled
   */
  async verifyBackButtonEnabled(): Promise<void> {
    await expect(this.backButton).toBeEnabled();
  }

  /**
   * Click Continue button
   */
  async clickContinue(): Promise<void> {
    await this.continueButton.click();
    // Wait for navigation - might redirect to external Affirm page
    await this.page.waitForTimeout(2000); // Give time for redirect
    await this.waitForLoad();
  }

  /**
   * Verify that page goes to Affirm checkout URL
   */
  async verifyAffirmCheckoutPage(): Promise<void> {
    const currentUrl = await this.getCurrentUrl();
    const expectedUrl = 'https://sandbox.affirm.com/products/checkout';
    if (!currentUrl.includes('sandbox.affirm.com/products/checkout')) {
      throw new Error(`Expected URL to contain "sandbox.affirm.com/products/checkout", but got "${currentUrl}"`);
    }
  }
}

