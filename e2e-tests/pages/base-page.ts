import { expect, Locator, Page } from '@playwright/test';

export class basePage {
  readonly page: Page;
  readonly continueButton: Locator;
  readonly headerText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.continueButton = page.locator("input[value='Continue']");
    this.headerText = page.locator('h1');
  }

  async assertPageTitle(title: string) {
    await expect(this.page).toHaveTitle(title);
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

  async clickRadioByLabel(optionLabel: string) {
    const radio = this.page.getByRole('radio', { name: optionLabel });
    await radio.check();
  }


}
