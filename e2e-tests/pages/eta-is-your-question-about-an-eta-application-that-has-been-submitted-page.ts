import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted extends basePage {
  readonly yesRadio: Locator;
  readonly noRadio: Locator;

  constructor(page: Page) {
    super(page);
    this.yesRadio = page.getByRole('radio', { name: 'Yes' });
    this.noRadio = page.getByRole('radio', { name: 'No' });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Is your question about an ETA application that has been submitted? – GOV.UK'
      : 'Is your question about an ETA application that has been submitted? – GOV.UK';
  }

  async answerQuestionSubmitted(hasSubmitted: 'Yes' | 'No') {
    await this.assertPageTitle(await this.expectedPageTitle());

    if (hasSubmitted === 'Yes') {
      await this.yesRadio.check();
    } else {
      await this.noRadio.check();
    }
    await this.clickContinueButton();
  }
}
