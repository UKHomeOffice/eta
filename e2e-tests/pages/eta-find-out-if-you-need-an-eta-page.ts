import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class etaFindOutIfYouNeedAnEta extends basePage {
  readonly continueAndAskQuestionButton: Locator;

  constructor(page: Page) {
    super(page);
    this.continueAndAskQuestionButton = page.getByRole('button', { name: 'Continue and ask question' });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Find out if you need an ETA – GOV.UK'
      : 'Find out if you need an ETA – GOV.UK';
  }

  async clickContinueAndAskQuestion() {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.click(this.continueAndAskQuestionButton);
  }
}
