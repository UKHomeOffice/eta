import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class etaQuestionAndContactDetailsNotSubmittedPage extends basePage {
  readonly question: Locator;
  readonly fullName: Locator;
  readonly emailAddress: Locator;
  readonly passportNumber: Locator;
  readonly guidanceLink: Locator;
  readonly tryApplyingOnlineLink: Locator;

  constructor(page: Page) {
    super(page);
    this.question = page.getByLabel('Your question');
    this.fullName = page.getByLabel('Your full name');
    this.emailAddress = page.getByLabel('Email address');
    this.passportNumber = page.getByLabel('Passport number (optional)');
    this.guidanceLink = page.getByRole('link', { name: /ETA guidance on GOV\.UK/i });
    this.tryApplyingOnlineLink = page.getByRole('link', { name: /try applying online instead\./i });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Your question and contact details – GOV.UK'
      : 'Your question and contact details – GOV.UK';
  }

  async completeForm(questionText: string, emailAddress: string, fullName: string, etaReferenceNumber?: string, passportNumber?: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.assertHeading('Your question and contact details');
    await this.type(this.question, questionText);
    await this.type(this.fullName, fullName);
    await this.type(this.emailAddress, emailAddress);
    await this.type(this.passportNumber, passportNumber ?? '');
    await this.clickContinueButton();
  }

  async completeFormAndClickGuidanceLink(questionText: string, emailAddress: string, fullName: string, etaReferenceNumber?: string, passportNumber?: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.assertHeading('Your question and contact details');
    await this.type(this.question, questionText);
    await this.type(this.fullName, fullName);
    await this.type(this.emailAddress, emailAddress);
    await this.type(this.passportNumber, passportNumber ?? '');
    await this.click(this.guidanceLink);
  }
}
