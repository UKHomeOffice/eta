import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class etaWhatIsYourQuestionAboutSubmitted extends basePage {
  readonly notReceivedConfirmationEmailRadio: Locator;
  readonly notReceivedDecisionRadio: Locator;
  readonly decisionOnEtaRadio: Locator;
  readonly somethingElseRadio: Locator;

  constructor(page: Page) {
    super(page);
    this.notReceivedConfirmationEmailRadio = page.getByRole('radio', { name: 'I have not received a confirmation email' });
    this.notReceivedDecisionRadio = page.getByRole('radio', { name: 'I have not received a decision' });
    this.decisionOnEtaRadio = page.getByRole('radio', { name: 'Question about the decision on my ETA' });
    this.somethingElseRadio = page.getByRole('radio', { name: 'Something else' });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What is your question about? - Ask a question about ETA – GOV.UK'
      : 'What is your question about? - Ask a question about ETA – GOV.UK';
  }

  async answerQuestionAboutSubmitted(option: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    
    await this.selectRadioOrCheckboxOptionWithText(option);
    await this.clickContinueButton();
  }
}
