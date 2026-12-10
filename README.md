# Electronic Travel Authorisation
Electronic Travel Authorisation (ETA) Application built using HOF (Home Office Forms) framework.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) - Tested against LTS
- NPM (installed with Node.js) - Works with versions 2 and 3
- [Redis server](http://redis.io/download) running on the default port

### Env

- NOTIFY_KEY=<ETA Gov notify team api key>
- NOTIFY_TEMPLATE=<Gov notify email template>
- CASEWORKER_EMAIL=<caseworker test email address>

### Up & Running

```bash
$ cd eta
$ yarn install
$ yarn run start:dev
```
Then visit: [http://localhost:8080/](http://localhost:8080/)

### ETA E2E tests

Set `SAS_HOF_EMAIL` in the environment or `.env` before running `yarn test:e2e`.
The journeys in [eta.step.ts](e2e-tests/steps/eta.step.ts) use explicit cases
matching the scenario IDs and descriptions in [eta.feature](e2e-tests/features/eta.feature).
Scenarios 1–7 submit a question; scenario 8 checks the guidance link without submitting.
Shared contact-details types are defined in [eta-types.ts](e2e-tests/utility-helper/eta-types.ts).

#### Validation tests

[eta-validation.feature](e2e-tests/features/eta-validation.feature) follows the LMR
validation format: check errors on a page, supply valid answers and continue through
the journey. It covers required radio pages, both contact-details forms, and invalid
email addresses. These tests stop at the check-your-answers page without sending
a question.

Run only validation scenarios with `yarn test:e2e --grep @EtaValidation`.

#### Playwright reports in Drone

PR tests run against the deployed branch environment. Nightly tests use the
existing `nightly_e2e_playwright` Drone cron; configure its schedule in Drone.
Set the `NIGHTLY_E2E_BASE_URL` Drone secret to the ETA test environment URL and
provide `SAS_HOF_EMAIL`. The tests submit questions, so use an appropriate test
environment and mailbox.

On passing or failing test runs, Drone writes a Playwright JSON report and an
outcome summary, then generates a single-file Allure HTML report when results
are available. It publishes the report as a GitHub prerelease asset and, for
PRs, creates or updates a bot comment. Download the HTML and open it in a
browser. Nightly publishing replaces the prior nightly asset. A missing report
or publishing failure is reported in the build; Slack links to the build if
the report is unavailable.

The GitHub App secrets `hof_ukho_gh_app_id`, `hof_ukho_gh_app_pk`, and
`hof_ukho_gh_app_install_id` must be configured for ETA. The app needs
Contents read/write for releases and Issues read/write for PR comments.
The existing `HOF_GH_APP_*` secrets are used separately for configuration cloning.
No token or webhook should be committed.

The nightly notification uses `slack_sas_hof_e2e_tests_webhook`. Its preview
shows only the ETA heading and test status; a colored attachment contains the
Drone build status, environment, counts and percentages, report link and the
pass/fail GIF. Slack controls expansion using its native Show more/less.
The Playwright exit code and summary are associated with the build number;
missing, stale or invalid results are reported as invalid, not as zero passes.
Report or notification failures cannot turn a failed Playwright step into a pass.
Use `yarn allure:generate` to generate a single-file report locally from
`allure-results`; Java is required.
