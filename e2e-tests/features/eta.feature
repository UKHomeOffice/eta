@EtaRegression @EtaRegressionCI
Feature: ETA - Electronic Travel Authorisation

  Scenario Outline: ETA - Electronic Travel Authorisation - E2E
    Given I visit the Ask a question about Electronic Travel Authorisation Page
    And I select the Continue button on the Ask a question about Electronic Travel Authorisation Page
    When I fill out the answers to ETA form pertaining to "<Description>"
    Then I am navigated to "Question submitted" page

    Examples:
      | Description                                        |
      | Not received confirmation email                    |
      | Not received decision                              |
      | Question about decision                            |
      | Do I need ETA                                      |
      | Applying for ETA on iPhone, question scanning chip |
      | Applying for ETA online                            |
      | Question about something else                      |

  Scenario: Verify that users are able to navigate to the ETA guidance page from 'Your question and contact details' page
    Given I visit the Ask a question about Electronic Travel Authorisation Page
    And I select the Continue button on the Ask a question about Electronic Travel Authorisation Page
    When I fill out the ETA form to page 'Your question and contact details' and then click the ETA guidance link
    Then I am navigated to electronic travel authorisation ETA page with url "https://www.gov.uk/eta"

  Scenario: Verify that users are able to navigate to the ETA guidance page from the ETA homepage
    Given I visit the ETA Homepage and click the guidance link
    Then I am navigated to electronic travel authorisation ETA page with url "https://www.gov.uk/eta"
