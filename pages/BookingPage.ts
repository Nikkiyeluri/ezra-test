import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * BookingPage class handles all interactions with the booking page
 */
export class BookingPage extends BasePage {
  // Locators
  readonly dateOfBirthInput: Locator;
  readonly sexAtBirthDropdown: Locator;
  readonly continueButton: Locator;
  readonly heartLungsCTScanCard: Locator;
  readonly mriScanCard: Locator;

  constructor(page: Page) {
    super(page);
    // Date of birth input - could be various formats
    this.dateOfBirthInput = page.locator('input[type="date"], input[name*="birth" i], input[placeholder*="birth" i], input[placeholder*="date" i]');
    // Sex at birth dropdown
    this.sexAtBirthDropdown = page.locator('select[name*="sex" i], select[name*="gender" i], select:has(option:has-text("sex"))');
    // Continue button
    this.continueButton = page.locator('button:has-text("Continue"), button[type="submit"]:has-text("Continue")');
    // Scan cards
    this.heartLungsCTScanCard = page.locator('text="Heart & Lungs CT Scan"').locator('..').first();
    this.mriScanCard = page.locator('text="MRI Scan"').locator('..').first();
  }

  /**
   * Verify that Date of birth text box and sex at birth dropdown are available
   */
  async verifyFormElementsAvailable(): Promise<void> {
    await this.dateOfBirthInput.waitFor({ state: 'visible' });
    await this.sexAtBirthDropdown.waitFor({ state: 'visible' });
  }

  /**
   * Enter date of birth
   * @param dateString - Date in format "DD-MM-YYYY" or "YYYY-MM-DD"
   */
  async enterDateOfBirth(dateString: string): Promise<void> {
    // Convert DD-MM-YYYY to YYYY-MM-DD if needed
    let formattedDate = dateString;
    if (dateString.includes('-') && dateString.split('-')[0].length === 2) {
      const [day, month, year] = dateString.split('-');
      formattedDate = `${year}-${month}-${day}`;
    }
    
    await this.dateOfBirthInput.fill(formattedDate);
    // Trigger change event if needed
    await this.dateOfBirthInput.blur();
    await this.page.waitForTimeout(500); // Wait for any validation/state updates
  }

  /**
   * Verify that Continue button is disabled
   */
  async verifyContinueButtonDisabled(): Promise<void> {
    await expect(this.continueButton).toBeDisabled();
  }

  /**
   * Verify that Continue button is enabled
   */
  async verifyContinueButtonEnabled(): Promise<void> {
    await expect(this.continueButton).toBeEnabled();
  }

  /**
   * Verify that "Heart & Lungs CT Scan" card is disabled
   */
  async verifyHeartLungsCTScanDisabled(): Promise<void> {
    const card = this.heartLungsCTScanCard;
    await card.waitFor({ state: 'visible' });
    // Check if card has disabled attribute or disabled class
    const isDisabled = await card.evaluate((el) => {
      return el.hasAttribute('disabled') || 
             el.classList.contains('disabled') || 
             el.getAttribute('aria-disabled') === 'true' ||
             (el as HTMLElement).style.pointerEvents === 'none';
    });
    
    if (!isDisabled) {
      // Alternative: check if card is not clickable
      const opacity = await card.evaluate((el) => window.getComputedStyle(el).opacity);
      if (parseFloat(opacity) >= 0.5) {
        throw new Error('Heart & Lungs CT Scan card should be disabled');
      }
    }
  }

  /**
   * Verify that "Heart & Lungs CT Scan" card is enabled
   */
  async verifyHeartLungsCTScanEnabled(): Promise<void> {
    const card = this.heartLungsCTScanCard;
    await card.waitFor({ state: 'visible' });
    const isEnabled = await card.evaluate((el) => {
      return !el.hasAttribute('disabled') && 
             !el.classList.contains('disabled') && 
             el.getAttribute('aria-disabled') !== 'true';
    });
    
    if (!isEnabled) {
      throw new Error('Heart & Lungs CT Scan card should be enabled');
    }
  }

  /**
   * Verify that all four cards are active/enabled
   */
  async verifyAllCardsActive(): Promise<void> {
    // Wait a bit for cards to render
    await this.page.waitForTimeout(1000);
    
    // Find all scan cards (assuming they have a common parent or class)
    const cards = this.page.locator('[class*="card"], [data-testid*="card"], [class*="scan"]');
    const count = await cards.count();
    
    if (count < 4) {
      throw new Error(`Expected at least 4 cards, but found ${count}`);
    }

    // Verify each card is enabled
    for (let i = 0; i < Math.min(count, 4); i++) {
      const card = cards.nth(i);
      await card.waitFor({ state: 'visible' });
      const isDisabled = await card.evaluate((el) => {
        return el.hasAttribute('disabled') || 
               el.classList.contains('disabled') || 
               el.getAttribute('aria-disabled') === 'true';
      });
      
      if (isDisabled) {
        throw new Error(`Card ${i + 1} should be enabled but appears disabled`);
      }
    }
  }

  /**
   * Select "MRI Scan" card
   */
  async selectMRIScan(): Promise<void> {
    await this.mriScanCard.waitFor({ state: 'visible' });
    await this.mriScanCard.click();
    await this.page.waitForTimeout(500); // Wait for selection state to update
  }

  /**
   * Click Continue button
   */
  async clickContinue(): Promise<void> {
    await this.continueButton.click();
    await this.waitForLoad();
  }

  /**
   * Verify that the current URL matches the expected URL
   */
  async verifyUrl(expectedUrl: string): Promise<void> {
    const currentUrl = await this.getCurrentUrl();
    if (!currentUrl.includes(expectedUrl)) {
      throw new Error(`Expected URL to contain "${expectedUrl}", but got "${currentUrl}"`);
    }
  }
}

