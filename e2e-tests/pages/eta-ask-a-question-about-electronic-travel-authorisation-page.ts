import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class etaAskAQuestionAboutElectronicTravelAuthorisation extends basePage {
  readonly continueButton: Locator;
  readonly etaGuidanceLink: Locator;
  readonly acceptCookiesButton: Locator;
  readonly hideCookiesMessageButton: Locator;

  constructor(page: Page) {
    super(page);
    this.continueButton = page.getByRole('button', { name: /^Continue$/i });
    this.etaGuidanceLink = page.getByRole('link', { name: /ETA guidance on GOV\.UK/i });
    this.acceptCookiesButton = page.locator('#accept-cookies-button');
    this.hideCookiesMessageButton = page.locator('#hide-accept-cookie-banner');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Ask a question about Electronic Travel Authorisation (ETA) – GOV.UK'
      : 'Ask a question about Electronic Travel Authorisation (ETA) – GOV.UK';
  }

  async openEtaHomePage() {
    await this.page.goto('/');
    await this.acceptCookiesIfPresent();
  }

  async acceptCookiesIfPresent() {
    if (await this.acceptCookiesButton.isVisible()) {
      await this.acceptCookiesButton.click();
    }

    if (await this.hideCookiesMessageButton.isVisible()) {
      await this.hideCookiesMessageButton.click();
    }
  }

  async clickContinueFromStart() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await this.click(this.continueButton);
  }

  async clickOnEtaGuidanceLink() {
    await this.etaGuidanceLink.click();
  }

}
