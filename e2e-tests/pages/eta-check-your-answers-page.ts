import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class etaCheckYourAnswersPage extends basePage {
  readonly acceptAndSendButton: Locator;

  constructor(page: Page) {
    super(page);
    this.acceptAndSendButton = page.getByRole('button', { name: 'Accept and send' });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Check your answers – GOV.UK'
      : 'Check your answers – GOV.UK';
  }

  async submitQuestion() {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.assertHeading('Check your answers');
    if (await this.acceptAndSendButton.count()) {
      await this.acceptAndSendButton.first().click();
      return;
    }
    await this.clickButtonByName('Accept and send');
  }

}
