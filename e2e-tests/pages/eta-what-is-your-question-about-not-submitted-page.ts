import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class etaWhatIsYourQuestionAboutNotSubmitted extends basePage {
  readonly needEtaRadio: Locator;
  readonly applyingForEtaRadio: Locator;
  readonly somethingElseRadio: Locator;

  constructor(page: Page) {
    super(page);
    this.needEtaRadio = page.getByRole('radio', { name: 'Do I need an ETA?' });
    this.applyingForEtaRadio = page.getByRole('radio', { name: 'Applying for an ETA' });
    this.somethingElseRadio = page.getByRole('radio', { name: 'Something else' });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What is your question about? - Ask a question about ETA – GOV.UK'
      : 'What is your question about? - Ask a question about ETA – GOV.UK';
  }

  async answerQuestionAboutNotSubmitted(option: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    
    await this.selectRadioOrCheckboxOptionWithText(option);
    await this.clickContinueButton();
  }
}
