import { expect, Locator, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export class basePage {
  readonly page: Page;
  readonly continueButton: Locator;
  readonly headerText: Locator;
  readonly thereIsAProblemText: Locator;
  readonly errorSummaryList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.continueButton = page.locator("input[value='Continue']");
    this.headerText = page.locator('h1');
    this.thereIsAProblemText = page.locator('#error-summary-title');
    this.errorSummaryList = page.locator("[class='govuk-list govuk-error-summary__list']");
  }

  async assertPageTitle(title: string) {
    await expect(this.page).toHaveTitle(title);
  }


  async assertAccessibility() {
    const results = await this.scanForAccessibilityIssues();
    // Record violations without stopping the test; it still fails in the final report.That what the expect.soft does.
    // Format violation details as JSON with two-space indentation for readability.
    expect.soft(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  }

  async scanForAccessibilityIssues() {
    await this.page.waitForLoadState('load');
    await expect(this.headerText).toBeVisible();

    return new AxeBuilder({ page: this.page })
      // Runs axe in legacy mode: analyses/scans the current page context, without opening a new page
      .setLegacyMode()
      .withTags([
        'wcag2a',
        'wcag2aa',
      ])
      .analyze();
  }
  
  async assertHeading(headingText: string) {
    await expect(this.page.getByRole('heading', { level: 1, name: headingText })).toBeVisible();
  }

  async click(locator: Locator) {
    await locator.click();
  }

  // Generic type
  async type(locator: Locator, text: string) {
    await locator.clear();
    await locator.fill(text);
    await this.page.keyboard.press('Tab');
  }

  async clickContinueButton() {
    await this.click(this.continueButton);
  }

  async clickButtonByName(buttonName: string) {
    const button = this.page.getByRole('button', { name: buttonName });
    if (await button.count()) {
      await button.first().click();
      return;
    }

    await this.page.locator(`input[type='submit'][value='${buttonName}']`).first().click();
  }

  async selectRadioOrCheckboxOptionWithText(text: string) {
    await this.page.getByRole('radio', { name: text.trim(), exact: false })
      .or(this.page.getByRole('checkbox', { name: text.trim(), exact: false })).check();
  }

  async getThereIsAProblemTextErrorText(): Promise<string | null> {
    return await this.thereIsAProblemText.textContent();
  }

  async getErrorSummaryListText(): Promise<string | null> {
    return await this.errorSummaryList.textContent();
  }

  generateRandomAlphabetString(length: number): string {
    if (!Number.isSafeInteger(length) || length < 0) throw new Error(`Invalid random string length: ${length}`);
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    return Array.from({ length }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
  }
  generateRandomAlphabetCharacters(charSize: string): string {
    return this.generateRandomAlphabetString(Number.parseInt(charSize, 10));
  }
}
