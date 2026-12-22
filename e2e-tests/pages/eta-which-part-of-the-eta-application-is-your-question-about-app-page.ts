import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class etaWhichPartOfTheEtaApplicationIsYourQuestionAboutApp extends basePage {
  readonly confirmEmailRadio: Locator;
  readonly photoRadio: Locator;
  readonly scanFaceRadio: Locator;
  readonly scanPassportChipRadio: Locator;
  readonly paymentRadio: Locator;
  readonly somethingElseRadio: Locator;

  constructor(page: Page) {
    super(page);
    this.confirmEmailRadio = page.getByRole('radio', { name: 'Confirming my email address with a security code' });
    this.photoRadio = page.getByRole('radio', { name: 'Taking a photo of myself of a passport' });
    this.scanFaceRadio = page.getByRole('radio', { name: 'Scanning my face' });
    this.scanPassportChipRadio = page.getByRole('radio', { name: 'Scanning the chip in my passport' });
    this.paymentRadio = page.getByRole('radio', { name: 'Paying for my application' });
    this.somethingElseRadio = page.getByRole('radio', { name: 'Something else' });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Which part of the ETA application is your question about? – GOV.UK'
      : 'Which part of the ETA application is your question about? – GOV.UK';
  }

  async answerQuestionApp(option: string) {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.selectRadioOrCheckboxOptionWithText(option);
    await this.clickContinueButton();
  }
}
