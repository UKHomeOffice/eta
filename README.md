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

