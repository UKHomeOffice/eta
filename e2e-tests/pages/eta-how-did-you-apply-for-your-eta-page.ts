import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class etaHowDidYouApplyForYourEta extends basePage {
  readonly androidAppRadio: Locator;
  readonly iphoneAppRadio: Locator;
  readonly onlineRadio: Locator;

  constructor(page: Page) {
    super(page);
    this.androidAppRadio = page.getByRole('radio', { name: 'UK ETA app on Android' });
    this.iphoneAppRadio = page.getByRole('radio', { name: 'UK ETA app on iPhone' });
    this.onlineRadio = page.getByRole('radio', { name: 'Online' });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: How did you apply for your ETA? – GOV.UK'
      : 'How did you apply for your ETA? – GOV.UK';
  }

  async answerHowDidYouApply(option: string) {
    await this.assertPageTitle(await this.expectedPageTitle());
    
    await this.selectRadioOrCheckboxOptionWithText(option);
    await this.clickContinueButton();
  }
}
