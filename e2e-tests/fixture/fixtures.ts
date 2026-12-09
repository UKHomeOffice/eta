import { test as base } from 'playwright-bdd';
import { basePage } from '../pages/base-page';
import { etaAskAQuestionAboutElectronicTravelAuthorisation } from '../pages/eta-ask-a-question-about-electronic-travel-authorisation-page';
import { etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted } from '../pages/eta-is-your-question-about-an-eta-application-that-has-been-submitted-page';
import { etaWhatIsYourQuestionAboutSubmitted } from '../pages/eta-what-is-your-question-about-submitted-page';
import { etaHowDidYouApplyForYourEta } from '../pages/eta-how-did-you-apply-for-your-eta-page';
import { etaYourQuestionAndContactDetailsSubmitted } from '../pages/eta-your-question-and-contact-details-submitted-page';
import { etaWhatIsYourQuestionAboutNotSubmitted } from '../pages/eta-what-is-your-question-about-not-submitted-page';
import { etaFindOutIfYouNeedAnEta } from '../pages/eta-find-out-if-you-need-an-eta-page';
import { etaHowAreYouApplyingForYourEta } from '../pages/eta-how-are-you-applying-for-your-eta-page';
import { etaWhichPartOfTheEtaApplicationIsYourQuestionAboutOnline } from '../pages/eta-which-part-of-the-eta-application-is-your-question-about-online-page';
import { etaWhichPartOfTheEtaApplicationIsYourQuestionAboutApp } from '../pages/eta-which-part-of-the-eta-application-is-your-question-about-app-page';
import { etaYourQuestionAndContactDetailsNotSubmitted } from '../pages/eta-your-question-and-contact-details-not-submitted-page';
import { etaCheckYourAnswers } from '../pages/eta-check-your-answers-page';
import { etaQuestionSent } from '../pages/eta-question-sent-page';

type Pages = {
  basePage: basePage;
  etaAskAQuestionAboutElectronicTravelAuthorisation: etaAskAQuestionAboutElectronicTravelAuthorisation;
  etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted: etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted;
  etaWhatIsYourQuestionAboutSubmitted: etaWhatIsYourQuestionAboutSubmitted;
  etaHowDidYouApplyForYourEta: etaHowDidYouApplyForYourEta;
  etaYourQuestionAndContactDetailsSubmitted: etaYourQuestionAndContactDetailsSubmitted;
  etaWhatIsYourQuestionAboutNotSubmitted: etaWhatIsYourQuestionAboutNotSubmitted;
  etaFindOutIfYouNeedAnEta: etaFindOutIfYouNeedAnEta;
  etaHowAreYouApplyingForYourEta: etaHowAreYouApplyingForYourEta;
  etaWhichPartOfTheEtaApplicationIsYourQuestionAboutOnline: etaWhichPartOfTheEtaApplicationIsYourQuestionAboutOnline;
  etaWhichPartOfTheEtaApplicationIsYourQuestionAboutApp: etaWhichPartOfTheEtaApplicationIsYourQuestionAboutApp;
  etaYourQuestionAndContactDetailsNotSubmitted: etaYourQuestionAndContactDetailsNotSubmitted;
  etaCheckYourAnswers: etaCheckYourAnswers;
  etaQuestionSent: etaQuestionSent;
};

export const test = base.extend<{ pages: Pages }>({
  pages: async ({ page }, use) => {
    await use({
      basePage: new basePage(page),
      etaAskAQuestionAboutElectronicTravelAuthorisation: new etaAskAQuestionAboutElectronicTravelAuthorisation(page),
      etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted: new etaIsYourQuestionAboutAnEtaApplicationThatHasBeenSubmitted(page),
      etaWhatIsYourQuestionAboutSubmitted: new etaWhatIsYourQuestionAboutSubmitted(page),
      etaHowDidYouApplyForYourEta: new etaHowDidYouApplyForYourEta(page),
      etaYourQuestionAndContactDetailsSubmitted: new etaYourQuestionAndContactDetailsSubmitted(page),
      etaWhatIsYourQuestionAboutNotSubmitted: new etaWhatIsYourQuestionAboutNotSubmitted(page),
      etaFindOutIfYouNeedAnEta: new etaFindOutIfYouNeedAnEta(page),
      etaHowAreYouApplyingForYourEta: new etaHowAreYouApplyingForYourEta(page),
      etaWhichPartOfTheEtaApplicationIsYourQuestionAboutOnline: new etaWhichPartOfTheEtaApplicationIsYourQuestionAboutOnline(page),
      etaWhichPartOfTheEtaApplicationIsYourQuestionAboutApp: new etaWhichPartOfTheEtaApplicationIsYourQuestionAboutApp(page),
      etaYourQuestionAndContactDetailsNotSubmitted: new etaYourQuestionAndContactDetailsNotSubmitted(page),
      etaCheckYourAnswers: new etaCheckYourAnswers(page),
      etaQuestionSent: new etaQuestionSent(page)
    });
  }
});

export const expect = test.expect;
