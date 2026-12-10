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
