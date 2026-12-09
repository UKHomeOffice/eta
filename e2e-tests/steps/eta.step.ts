import { createBdd } from 'playwright-bdd';
import { expect, test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export const { Given, When, Then } = createBdd(test);

Given('I visit the Ask a question about Electronic Travel Authorisation Page', async ({ pages }) => {
    await pages.etaHomePage.openEtaHomePage();
    await pages.etaHomePage.clickContinueFromStart();
});

Given('I visit the ETA Homepage and click the guidance link', async ({ pages, page }) => {
    await pages.etaHomePage.openEtaHomePage();
    await pages.etaHomePage.clickOnEtaGuidanceLink();
});

When('I fill out the answers to ETA form pertaining to {string}', async ({ pages }, scenarioDescription: string) => {
    switch (scenarioDescription) {
        case 'Not received confirmation email':
            await pages.etaApplicationSubmittedPage.answerQuestionSubmitted(c.YES);
            await pages.etaQuestionAboutSubmittedPage.answerQuestionAboutSubmitted('I have not received a confirmation email');
            await pages.etaHowDidYouApplyPage.answerHowDidYouApply(c.APPLY_USING_IPHONE);
            await pages.etaQuestionAndContactDetailsSubmittedPage.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER, c.PASSPORT_NUMBER);
            break;
        case 'Not received decision':
            await pages.etaApplicationSubmittedPage.answerQuestionSubmitted(c.YES);
            await pages.etaQuestionAboutSubmittedPage.answerQuestionAboutSubmitted('I have not received a decision');
            await pages.etaHowDidYouApplyPage.answerHowDidYouApply(c.APPLY_ONLINE);
            await pages.etaQuestionAndContactDetailsSubmittedPage.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER);
            break;
        case 'Question about decision':
            await pages.etaApplicationSubmittedPage.answerQuestionSubmitted(c.YES);
            await pages.etaQuestionAboutSubmittedPage.answerQuestionAboutSubmitted('Question about the decision on my ETA');
            await pages.etaQuestionAndContactDetailsSubmittedPage.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER);
            break;
        case 'Do I need ETA':
            await pages.etaApplicationSubmittedPage.answerQuestionSubmitted(c.NO);
            await pages.etaQuestionAboutNotSubmittedPage.answerQuestionAboutNotSubmitted('Do I need an ETA?');
            await pages.etaEligibilityPage.clickContinueAndAskQuestion();
            await pages.etaQuestionAndContactDetailsNotSubmittedPage.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER);
            break;
        case 'Applying for ETA on iPhone, question scanning chip':
            await pages.etaApplicationSubmittedPage.answerQuestionSubmitted(c.NO);
            await pages.etaQuestionAboutNotSubmittedPage.answerQuestionAboutNotSubmitted('Applying for an ETA');
            await pages.etaHowAreYouApplyingPage.answerHowAreYouApplying(c.APPLY_USING_IPHONE);
            await pages.etaQuestionAppPage.answerQuestionApp(c.QUESTION_SCANNING_PASSPORT_CHIP);
            await pages.etaQuestionAndContactDetailsNotSubmittedPage.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER, c.PASSPORT_NUMBER);
            break;
        case 'Applying for ETA online':
            await pages.etaApplicationSubmittedPage.answerQuestionSubmitted(c.NO);
            await pages.etaQuestionAboutNotSubmittedPage.answerQuestionAboutNotSubmitted('Applying for an ETA');
            await pages.etaHowAreYouApplyingPage.answerHowAreYouApplying(c.APPLY_ONLINE);
            await pages.etaQuestionOnlinePage.answerQuestionOnline(c.QUESTION_PAYING_FOR_APPLICATION);
            await pages.etaQuestionAndContactDetailsNotSubmittedPage.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER);
            break;
        case 'Question about something else':
            await pages.etaApplicationSubmittedPage.answerQuestionSubmitted(c.YES);
            await pages.etaQuestionAboutSubmittedPage.answerQuestionAboutSubmitted('Something else');
            await pages.etaHowDidYouApplyPage.answerHowDidYouApply(c.APPLY_ONLINE);
            await pages.etaQuestionAndContactDetailsSubmittedPage.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER);
            break;
        default:
            throw new Error(`Unsupported ETA scenario id: ${scenarioDescription}`);
    }

    await pages.etaCheckYourAnswersPage.submitQuestion();
    await pages.etaConfirmationPage.assertQuestionSubmitted();
});

When('I fill out the ETA form to page {string} and then click the ETA guidance link', async ({ pages }, arg: string) => {
    await pages.etaApplicationSubmittedPage.answerQuestionSubmitted(c.NO);
    await pages.etaQuestionAboutNotSubmittedPage.answerQuestionAboutNotSubmitted('Applying for an ETA');
    await pages.etaHowAreYouApplyingPage.answerHowAreYouApplying(c.APPLY_USING_IPHONE);
    await pages.etaQuestionAppPage.answerQuestionApp(c.QUESTION_PAYING_FOR_APPLICATION);
    await pages.etaQuestionAndContactDetailsNotSubmittedPage.completeFormAndClickGuidanceLink(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.EMPTY_ETA_REFERENCE_NUMBER, c.PASSPORT_NUMBER);
});

Then('I am navigated to {string} page', async ({ pages }, expectedPageHeaderText: string) => {
    const actualPageHeaderTextLocator = pages.etaConfirmationPage.headerText;
    await expect(actualPageHeaderTextLocator).toHaveText(expectedPageHeaderText);
});

Then('I am navigated to electronic travel authorisation ETA page with url {string}', async ({ pages }, ETA_GUIDANCE_URL: string) => {
    await expect(pages.basePage.page).toHaveURL(ETA_GUIDANCE_URL);
});