# SaucedemoPractice

Coded Cypress automation framework for the SauceDemo order placement process. The implementation is business-centric and intentionally avoids recorder-style or generated-only test cases.

## Scope

The framework covers only the regression test plan for the order placement process:

- access into the order flow
- product selection for ordering
- cart integrity inside the flow
- checkout validation
- order review and pricing
- successful order completion
- negative user coverage relevant to the same flow
- state control through logout and reset app state
- visual user spot checks on the same flow

## Design pattern

The automation uses a layered structure that a senior QA engineer would typically keep maintainable over time:

- `tests` by business intent
- `flows` for reusable business sequences
- `pages` for page interactions
- `components` for shared UI such as header and sidebar
- `assertions` for verifications kept separate from actions
- `data` for users, products, and checkout inputs

## Project structure

```text
SaucedemoPractice
├── cypress
│   ├── assertions
│   ├── components
│   ├── data
│   ├── e2e/order-placement
│   │   ├── happy-path
│   │   ├── validation
│   │   ├── negative-users
│   │   ├── state-management
│   │   └── visual-user
│   ├── flows
│   ├── pages
│   └── support
├── docs
└── .github/workflows
```

## Main suites

- `happy-path`: core successful order placement scenarios
- `validation`: mandatory-field and cancel checks
- `negative-users`: access denial before the order flow starts
- `state-management`: cart persistence, reset, and logout behavior
- `visual-user`: same order flow for `visual_user` with screenshot evidence

## Installation

```bash
npm install
```

## Run commands

```bash
npm test
npm run test:regression
npm run test:happy-path
npm run test:validation
npm run test:negative-users
npm run test:state-management
npm run test:visual-user
npm run cy:open
```

## Notes

- Default execution browser is Electron.
- Base URL is configured in `cypress.config.js`.
- The framework is fully code-based and does not rely on record-only tooling.
- Screenshot evidence is generated for the `visual_user` flow.

## Test users used in scope

- `standard_user / secret_sauce`
- `locked_out_user / secret_sauce`
- `visual_user / secret_sauce`
