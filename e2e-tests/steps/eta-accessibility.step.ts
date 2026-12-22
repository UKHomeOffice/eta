import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';
import { basePage } from '../pages/base-page';

const { When, Then } = createBdd(test);


Then('the {string} page should have no accessibility violations', async ({ pages }, arg: string) => {
  await pages.basePage.assertAccessibility();
});

When('I continue from the {string} page', async ({ pages }, page: string) => {
  switch (page) {
    case "Ask a question about Electronic Travel Authorisation (ETA)":
      await pages.etaAskAQuestionAboutElectronicTravelAuthorisation.clickContinueFromStart();
      break;

    case "How did you apply for your ETA?":
      await pages.etaHowDidYouApplyForYourEta.answerHowDidYouApply(c.APPLY_USING_IPHONE);
      break;

    case "Your question and contact details":
      await pages.etaYourQuestionAndContactDetailsSubmitted.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER, c.PASSPORT_NUMBER);
      break;

    case "Find out if you need an ETA":
      await pages.etaFindOutIfYouNeedAnEta.clickContinueAndAskQuestion();
      break;

    case "Your question and contact details - not submitted":
      await pages.etaYourQuestionAndContactDetailsNotSubmitted.completeForm(c.QUESTION_TEXT, c.SAS_HOF_EMAIL, c.FULL_NAME, c.ETA_REFERENCE_NUMBER);
      break;

    case "Which part of the ETA application is your question about?":
      await pages.etaWhichPartOfTheEtaApplicationIsYourQuestionAboutOnline.answerQuestionOnline(c.QUESTION_PAYING_FOR_APPLICATION);
      break;

    case "Check your answers":
      await pages.etaCheckYourAnswers.submitQuestion();
      break;

    case "Question submitted":
      await pages.etaQuestionSent.assertQuestionSubmitted();
      break;

    default:
      throw new Error(`Invalid scenario: ${page}`);
  }
});


When('I continue from the {string} page by entering {string} value', async ({ pages }, page: string, value: string) => {
  switch (page) {
    case "Is your question about an ETA application that has been submitted?":
      await pages.etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted.answerQuestionSubmitted(value);
      break;

    case "What is your question about?":
      await pages.etaWhatIsYourQuestionAboutSubmitted.answerQuestionAboutSubmitted(value);
      break;

    case "What is your question about? - not submitted":
      await pages.etaWhatIsYourQuestionAboutNotSubmitted.answerQuestionAboutNotSubmitted(value);
      break;

    case "How are you applying for your ETA?":
      await pages.etaHowAreYouApplyingForYourEta.answerHowAreYouApplying(value);
      break;

    default:
      throw new Error(`Invalid scenario: ${page}`);
  }
}); 