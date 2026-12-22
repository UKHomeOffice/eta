@EtaRegression @EtaRegressionCI @EtaAccessibilityTest
Feature: ETA - Accessibility
  # Scans every page in the journey, including validation error states, against WCAG 2 A and AA.
  # Violations are recorded as soft assertions so all pages are checked in a single run.
  Scenario: Accessibility check on every page of the ETA journey 1
    Given I visit the Ask a question about Electronic Travel Authorisation Page
    Then the "Ask a question about Electronic Travel Authorisation (ETA)" page should have no accessibility violations
#
    When I continue from the "Ask a question about Electronic Travel Authorisation (ETA)" page
    Then the "Is your question about an ETA application that has been submitted?" page should have no accessibility violations
#
    When I continue from the "Is your question about an ETA application that has been submitted?" page by entering "Yes" value
    Then the "What is your question about?" page should have no accessibility violations
#
    When I continue from the "What is your question about?" page by entering "I have not received a confirmation email" value
    Then the "How did you apply for your ETA?" page should have no accessibility violations
#
    When I continue from the "How did you apply for your ETA?" page
    Then the "Your question and contact details" page should have no accessibility violations
#
    When I continue from the "Your question and contact details" page
    Then the "Check your answers" page should have no accessibility violations
#
    When I continue from the "Check your answers" page
    Then the "Question submitted" page should have no accessibility violations



  Scenario: Accessibility check on every page of the ETA journey 2
    Given I visit the Ask a question about Electronic Travel Authorisation Page
    When I continue from the "Ask a question about Electronic Travel Authorisation (ETA)" page
    And I continue from the "Is your question about an ETA application that has been submitted?" page by entering "No" value
    And I continue from the "What is your question about? - not submitted" page by entering "Applying for an ETA" value
    Then the "How are you applying for your ETA?" page should have no accessibility violations
#
    When I continue from the "How are you applying for your ETA?" page by entering "UK ETA app on iPhone" value
    Then the "Which part of the ETA application is your question about?" page should have no accessibility violations
#
    When I continue from the "Which part of the ETA application is your question about?" page
    Then the "Your question and contact details - not submitted" page should have no accessibility violations
#
    When I continue from the "Your question and contact details - not submitted" page
    Then the "Check your answers" page should have no accessibility violations    

    When I continue from the "Check your answers" page
    Then the "Question submitted" page should have no accessibility violations