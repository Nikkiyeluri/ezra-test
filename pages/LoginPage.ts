import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * LoginPage class handles all interactions with the login page
 */
export class LoginPage extends BasePage {
  // Locators
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly bookScanButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('input[type="email"], input[name="email"], input[placeholder*="email" i]');
    this.passwordInput = page.locator('input[type="password"], input[name="password"]');
    this.signInButton = page.locator('button:has-text("Sign in"), button[type="submit"]');
    this.bookScanButton = page.locator('button:has-text("Book a scan"), a:has-text("Book a scan")');
  }

  /**
   * Navigate to the sign-in page
   */
  async goto(): Promise<void> {
    await this.page.goto('/sign-in');
    await this.waitForLoad();
  }

  /**
   * Perform login with email and password
   */
  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
    await this.waitForLoad();
  }

  /**
   * Verify that navigation goes to home page: https://myezra-staging.ezra.com/
   */
  async verifyHomePage(): Promise<void> {
    const currentUrl = await this.getCurrentUrl();
    const expectedBaseUrl = 'https://myezra-staging.ezra.com';
    
    // Parse URL to check path
    try {
      const url = new URL(currentUrl);
      // Should be on the base domain with no path or just root path
      const isHomePage = url.origin === expectedBaseUrl && 
                        (url.pathname === '/' || url.pathname === '');
      
      if (!isHomePage) {
        throw new Error(`Expected to be on home page (${expectedBaseUrl}/), but current URL is: ${currentUrl}`);
      }
    } catch (error) {
      if (error instanceof Error && error.message.includes('Expected to be on home page')) {
        throw error;
      }
      throw new Error(`Failed to parse URL: ${currentUrl}`);
    }
  }

  /**
   * Verify that "Book a scan" button is available in home page
   */
  async verifyBookScanButtonAvailable(): Promise<void> {
    await this.bookScanButton.waitFor({ state: 'visible' });
  }

  /**
   * Click on "Book a scan" button
   */
  async clickBookScan(): Promise<void> {
    await this.bookScanButton.click();
    await this.waitForLoad();
  }
}

