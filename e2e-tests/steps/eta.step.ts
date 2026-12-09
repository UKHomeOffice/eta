import { createBdd } from 'playwright-bdd';
import { expect, test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export const { Given, When, Then } = createBdd(test);

Given('I visit the Ask a question about Electronic Travel Authorisation Page', async ({ pages }) => {
    await pages.etaAskAQuestionAboutElectronicTravelAuthorisation.openEtaHomePage();
    await pages.etaAskAQuestionAboutElectronicTravelAuthorisation.clickContinueFromStart();
});

Given('I visit the ETA Homepage and click the guidance link', async ({ pages, page }) => {
    await pages.etaAskAQuestionAboutElectronicTravelAuthorisation.openEtaHomePage();
    await pages.etaAskAQuestionAboutElectronicTravelAuthorisation.clickOnEtaGuidanceLink();
});

When('I fill out the answers to ETA form pertaining to {string}', async ({ pages }, scenarioDescription: string) => {
    switch (scenarioDescription) {
        case 'Not received confirmation email':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.YES);
            await pages.etaWhatIsYourQuestionAboutSubmitted.answerQuestionAboutSubmitted('I have not received a confirmation email');
            await pages.etaHowDidYouApplyForYourEta.answerHowDidYouApply(c.APPLY_USING_IPHONE);
            await pages.etaYourQuestionAndContactDetailsSubmitted.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER, c.PASSPORT_NUMBER);
            break;
        case 'Not received decision':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.YES);
            await pages.etaWhatIsYourQuestionAboutSubmitted.answerQuestionAboutSubmitted('I have not received a decision');
            await pages.etaHowDidYouApplyForYourEta.answerHowDidYouApply(c.APPLY_ONLINE);
            await pages.etaYourQuestionAndContactDetailsSubmitted.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER);
            break;
        case 'Question about decision':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.YES);
            await pages.etaWhatIsYourQuestionAboutSubmitted.answerQuestionAboutSubmitted('Question about the decision on my ETA');
            await pages.etaYourQuestionAndContactDetailsSubmitted.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER);
            break;
        case 'Do I need ETA':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.NO);
            await pages.etaWhatIsYourQuestionAboutNotSubmitted.answerQuestionAboutNotSubmitted('Do I need an ETA?');
            await pages.etaFindOutIfYouNeedAnEta.clickContinueAndAskQuestion();
            await pages.etaYourQuestionAndContactDetailsNotSubmitted.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER);
            break;
        case 'Applying for ETA on iPhone, question scanning chip':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.NO);
            await pages.etaWhatIsYourQuestionAboutNotSubmitted.answerQuestionAboutNotSubmitted('Applying for an ETA');
            await pages.etaHowAreYouApplyingForYourEta.answerHowAreYouApplying(c.APPLY_USING_IPHONE);
            await pages.etaWhichPartOfTheEtaApplicationIsYourQuestionAboutApp.answerQuestionApp(c.QUESTION_SCANNING_PASSPORT_CHIP);
            await pages.etaYourQuestionAndContactDetailsNotSubmitted.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER, c.PASSPORT_NUMBER);
            break;
        case 'Applying for ETA online':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.NO);
            await pages.etaWhatIsYourQuestionAboutNotSubmitted.answerQuestionAboutNotSubmitted('Applying for an ETA');
            await pages.etaHowAreYouApplyingForYourEta.answerHowAreYouApplying(c.APPLY_ONLINE);
            await pages.etaWhichPartOfTheEtaApplicationIsYourQuestionAboutOnline.answerQuestionOnline(c.QUESTION_PAYING_FOR_APPLICATION);
            await pages.etaYourQuestionAndContactDetailsNotSubmitted.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER);
            break;
        case 'Question about something else':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.YES);
            await pages.etaWhatIsYourQuestionAboutSubmitted.answerQuestionAboutSubmitted('Something else');
            await pages.etaHowDidYouApplyForYourEta.answerHowDidYouApply(c.APPLY_ONLINE);
            await pages.etaYourQuestionAndContactDetailsSubmitted.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER);
            break;
        default:
            throw new Error(`Unsupported ETA scenario id: ${scenarioDescription}`);
    }

    await pages.etaCheckYourAnswers.submitQuestion();
    await pages.etaQuestionSent.assertQuestionSubmitted();
});

When('I fill out the ETA form to page {string} and then click the ETA guidance link', async ({ pages }, arg: string) => {
    await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.NO);
    await pages.etaWhatIsYourQuestionAboutNotSubmitted.answerQuestionAboutNotSubmitted('Applying for an ETA');
    await pages.etaHowAreYouApplyingForYourEta.answerHowAreYouApplying(c.APPLY_USING_IPHONE);
    await pages.etaWhichPartOfTheEtaApplicationIsYourQuestionAboutApp.answerQuestionApp(c.QUESTION_PAYING_FOR_APPLICATION);
    await pages.etaYourQuestionAndContactDetailsNotSubmitted.completeFormAndClickGuidanceLink(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.EMPTY_ETA_REFERENCE_NUMBER, c.PASSPORT_NUMBER);
});

Then('I am navigated to {string} page', async ({ pages }, expectedPageHeaderText: string) => {
    const actualPageHeaderTextLocator = pages.etaQuestionSent.headerText;
    await expect(actualPageHeaderTextLocator).toHaveText(expectedPageHeaderText);
});

Then('I am navigated to electronic travel authorisation ETA page with url {string}', async ({ pages }, ETA_GUIDANCE_URL: string) => {
    await expect(pages.basePage.page).toHaveURL(ETA_GUIDANCE_URL);
});