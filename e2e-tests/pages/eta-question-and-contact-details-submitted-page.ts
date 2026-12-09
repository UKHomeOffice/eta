import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';
import { EtaScenarioData } from '../utility-helper/eta-test-data';

export class etaQuestionAndContactDetailsSubmittedPage extends basePage {
  readonly question: Locator;
  readonly emailAddress: Locator;
  readonly fullName: Locator;
  readonly etaReferenceNumber: Locator;
  readonly passportNumber: Locator;

  constructor(page: Page) {
    super(page);
    this.question = page.locator('#your-question');
    this.emailAddress = page.locator('#email');
    this.fullName = page.locator('#name');
    this.etaReferenceNumber = page.locator('#eta-reference-number');
    this.passportNumber = page.locator('#passport-number');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Your question and contact details – GOV.UK'
      : 'Your question and contact details – GOV.UK';
  }

  async completeForm(data: EtaScenarioData) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.type(this.question, data.questionText);
    await this.type(this.emailAddress, data.emailAddress);
    await this.type(this.fullName, data.fullName);
    await this.type(this.etaReferenceNumber, data.etaReferenceNumber ?? '');
    await this.type(this.passportNumber, data.passportNumber ?? '');
    await this.clickContinueButton();
  }
}
