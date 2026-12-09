import { Locator, Page, expect } from '@playwright/test';
import { basePage } from './base-page';

export class etaConfirmationPage extends basePage {
  readonly confirmationHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.confirmationHeading = page.getByRole('heading', { level: 1, name: 'Question submitted' });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Question sent - Ask a question about ETA – GOV.UK'
      : 'Question sent - Ask a question about ETA – GOV.UK';
  }

  async assertQuestionSubmitted() {
    await this.assertPageTitle(await this.expectedPageTitle());
    await expect(this.confirmationHeading).toBeVisible();
  }
}
