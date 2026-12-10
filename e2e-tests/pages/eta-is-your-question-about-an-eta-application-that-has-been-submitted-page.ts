import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted extends basePage {


  constructor(page: Page) {
    super(page);
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Is your question about an ETA application that has been submitted? – GOV.UK'
      : 'Is your question about an ETA application that has been submitted? – GOV.UK';
  }


  async answerQuestionSubmitted(option: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    
    await this.selectRadioOrCheckboxOptionWithText(option);
    await this.clickContinueButton();
  }
}
