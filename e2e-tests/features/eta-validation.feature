@EtaRegression @EtaRegressionCI @EtaValidation
Feature: ETA - Form validation

  Background:
    Given I visit the Ask a question about Electronic Travel Authorisation Page
    And I select the Continue button on the Ask a question about Electronic Travel Authorisation Page
#

  Scenario: Validate the submitted application journey
    # Is your question about an ETA application that has been submitted?
    When I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "Select yes if your question is about an ETA that has been submitted" error summary
    When I select "Yes" on the "Is your question about an ETA application that has been submitted?" page
    # What is your question about?
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "Select what your question is about" error summary
    When I select "I have not received a confirmation email" on the "What is your question about? (submitted)" page
    # How did you apply for your ETA?
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "Select how you applied for your ETA" error summary
    When I select "Online" on the "How did you apply for your ETA?" page
    # Your question and contact details
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "Enter your question¬Enter your email address¬Enter the full name of the person that applied" error summary
    When I complete "submitted" ETA contact details with the below details:
      | Question             | Enter 2001 characters |
      | Full name            | HOF Test User         |
      | Email address        | invalid-email         |
      | ETA reference number |   2021-1111-1234-0000 |
      | Passport number      |              1208297A |
    Then I should see "There is a problem" error message displayed
    And I should see "Question must be 2,000 characters or less and must not include [ ] < > / |¬Enter a real email address" error summary
    When I complete "submitted" ETA contact details with the below details:
      | Question             | Test question       |
      | Full name            | HOF Test User       |
      | Email address        | test@example.com    |
      | ETA reference number | 2021-1111-1234-0000 |
      | Passport number      |            1208297A |
    Then I should see the "Check your answers" heading
#

  Scenario: Validate the not submitted application journey using the app
    When I select "No" on the "Is your question about an ETA application that has been submitted?" page
    # What is your question about?
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "Select what your question is about" error summary
    When I select "Applying for an ETA" on the "What is your question about? (not submitted)" page
    # How are you applying for your ETA?
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "Select how you are applying for your ETA" error summary
    When I select "UK ETA app on iPhone" on the "How are you applying for your ETA?" page
    Then I am on the "/question-app" ETA page
    # Which part of the ETA application is your question about?
    When I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "Select which part of the application your question is about" error summary
    When I select "Scanning the chip in my passport" on the "Which part of the ETA application is your question about? (app)" page
    # Your question and contact details
    And I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "Enter your question¬Enter your full name¬Enter your email address" error summary
    When I complete "not submitted" ETA contact details with the below details:
      | Question        | Automation sample question |
      | Full name       | HOF Test User              |
      | Email address   | invalid-email              |
      | Passport number |                   1208297A |
    Then I should see "There is a problem" error message displayed
    And I should see "Enter a real email address" error summary
    When I complete "not submitted" ETA contact details with the below details:
      | Question        | Automation sample question |
      | Full name       | HOF Test User              |
      | Email address   | test@example.com           |
      | Passport number |                   1208297A |
    Then I should see the "Check your answers" heading
#

  Scenario: Validate the online application question page
    When I select "No" on the "Is your question about an ETA application that has been submitted?" page
    And I select "Applying for an ETA" on the "What is your question about? (not submitted)" page
    And I select "Online" on the "How are you applying for your ETA?" page
    Then I am on the "/question-online" ETA page
    When I select continue
    Then I should see "There is a problem" error message displayed
    And I should see "Select which part of the application your question is about" error summary
    When I select "Paying for my application" on the "Which part of the ETA application is your question about? (online)" page
    Then I am on the "/details-not-submitted" ETA page
