import { createBdd } from 'playwright-bdd';
import type { DataTable } from 'playwright-bdd';
import { expect, test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export const { Given, When, Then } = createBdd(test);

Given('I visit the Ask a question about Electronic Travel Authorisation Page', async ({ pages }) => {
    await pages.etaAskAQuestionAboutElectronicTravelAuthorisation.openEtaHomePage();
});

Given('I select the Continue button on the Ask a question about Electronic Travel Authorisation Page', async ({ pages }) => {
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


//*********************************************************** Validation bdd start from here **************************************************************** */
When('I choose to navigate to {string} page', async ({ pages }, pageTitle: string) => {
    switch (pageTitle) {
        case 'Is your question about an ETA application that has been submitted?':
            break;
        case 'What is your question about? (submitted)':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.YES);
            break;
        case 'How did you apply for your ETA?':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.YES);
            await pages.etaWhatIsYourQuestionAboutSubmitted.answerQuestionAboutSubmitted('I have not received a confirmation email');
            break;
        case 'Your question and contact details (submitted)':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.YES);
            await pages.etaWhatIsYourQuestionAboutSubmitted.answerQuestionAboutSubmitted('I have not received a confirmation email');
            await pages.etaHowDidYouApplyForYourEta.answerHowDidYouApply(c.APPLY_ONLINE);
            break;
        case 'What is your question about? (not submitted)':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.NO);
            break;
        case 'How are you applying for your ETA?':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.NO);
            await pages.etaWhatIsYourQuestionAboutNotSubmitted.answerQuestionAboutNotSubmitted('Applying for an ETA');
            break;
        case 'Which part of the ETA application is your question about? (app)':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.NO);
            await pages.etaWhatIsYourQuestionAboutNotSubmitted.answerQuestionAboutNotSubmitted('Applying for an ETA');
            await pages.etaHowAreYouApplyingForYourEta.answerHowAreYouApplying(c.APPLY_USING_IPHONE);
            break;
        case 'Which part of the ETA application is your question about? (online)':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.NO);
            await pages.etaWhatIsYourQuestionAboutNotSubmitted.answerQuestionAboutNotSubmitted('Applying for an ETA');
            await pages.etaHowAreYouApplyingForYourEta.answerHowAreYouApplying(c.APPLY_ONLINE);
            break;
        case 'Your question and contact details (not submitted)':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(c.NO);
            await pages.etaWhatIsYourQuestionAboutNotSubmitted.answerQuestionAboutNotSubmitted('Something else');
            break;
        default:
            throw new Error(`Unsupported ETA validation page: ${pageTitle}`);
    }
});

When('I select continue', async ({ pages }) => {
    await pages.basePage.clickContinueButton();
});

Then('I should see {string} error message displayed', async ({ pages }, expectedErrorMessage: string) => {
    const actualErrorMessageLocator = await pages.basePage.getThereIsAProblemTextErrorText();
    expect(expectedErrorMessage).toEqual(actualErrorMessageLocator!);
});

Then('I should see {string} error summary', async ({ pages }, expectedErrorMessage: string) => {
    const expectedErrorArray = expectedErrorMessage.trim().split('¬');

    const actualText = await pages.basePage.getErrorSummaryListText();
    const actualErrorArray = actualText!
        .replaceAll('\t', '') // remove ALL tabs
        .trim()             // remove leading/trailing whitespace
        .split(/\r?\n/);    // handle all newline types

    expect(actualErrorArray).toEqual(expectedErrorArray);
});

When('I select {string} on the {string} page', async ({ pages }, option: string, pageTitle: string) => {
    switch (pageTitle) {
        case 'Is your question about an ETA application that has been submitted?':
            await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(option);
            break;
        case 'What is your question about? (submitted)':
            await pages.etaWhatIsYourQuestionAboutSubmitted.answerQuestionAboutSubmitted(option);
            break;
        case 'What is your question about? (not submitted)':
            await pages.etaWhatIsYourQuestionAboutNotSubmitted.answerQuestionAboutNotSubmitted(option);
            break;
        case 'How did you apply for your ETA?':
            await pages.etaHowDidYouApplyForYourEta.answerHowDidYouApply(option);
            break;
        case 'How are you applying for your ETA?':
            await pages.etaHowAreYouApplyingForYourEta.answerHowAreYouApplying(option);
            break;
        case 'Which part of the ETA application is your question about? (app)':
            await pages.etaWhichPartOfTheEtaApplicationIsYourQuestionAboutApp.answerQuestionApp(option);
            break;
        case 'Which part of the ETA application is your question about? (online)':
            await pages.etaWhichPartOfTheEtaApplicationIsYourQuestionAboutOnline.answerQuestionOnline(option);
            break;
        default:
            throw new Error(`Unsupported ETA validation page: ${pageTitle}`);
    }
});

When('I complete {string} ETA contact details with the below details:', async ({ pages }, journey: string, dataTable: DataTable) => {
    const data = dataTable.rowsHash();

    let question = data['Question'];
    if (question.toLowerCase().includes("2001 characters")) {
        const charSize = question.replace(/[^0-9]/g, "");
        question = pages.basePage.generateRandomAlphabetCharacters(charSize);
    }
    const fullName = data['Full name'];
    const emailAddress = data['Email address'];
    const etaReferenceNumber = data['ETA reference number'];
    const passportNumber = data['Passport number'];

    switch (journey) {
        case 'submitted':
            await pages.etaYourQuestionAndContactDetailsSubmitted.completeForm(question, emailAddress, fullName, etaReferenceNumber, passportNumber);
            break;
        case 'not submitted':
            await pages.etaYourQuestionAndContactDetailsNotSubmitted.completeForm(question, emailAddress, fullName, undefined, passportNumber);
            break;
        default:
            throw new Error(`Unsupported ETA contact details journey: ${journey}`);
    }
});

Then('I am on the {string} ETA page', async ({ pages }, path: string) => {
    await expect(pages.basePage.page).toHaveURL(new URL(path, pages.basePage.page.url()).toString());
});

Then('I should see the {string} heading', async ({ pages }, heading: string) => {
    await pages.basePage.assertHeading(heading);
});
