# Web Automation Demo - Cypress + TypeScript

[![Cypress Tests](https://github.com/deefex/web-automation-demo-cypress/actions/workflows/cypress.yml/badge.svg?branch=main)](https://github.com/deefex/web-automation-demo-cypress/actions/workflows/cypress.yml)

This repository demonstrates modern end-to-end web automation using [Cypress](https://www.cypress.io/) with TypeScript.
It is designed as a portfolio showcase to highlight best practices in test automation, OOP design, and maintainable architecture.

## Purpose

This project showcases:

- Automated interaction with forms, checkboxes, dropdowns, modals, drag-and-drop elements, and tables
- Handling login flows, dynamic elements, and asynchronous content loading
- Robust Page Object Model (POM) design with class inheritance and reusable methods
- TypeScript features such as async-safe Cypress chains, strict typing, and modular code
- Test data abstraction for clean and maintainable tests
- Reusable commands and helper assertions for scalable test design
- CI integration with GitHub Actions

This project is self-contained: anyone can clone the repo and run tests immediately without external credentials.

## Current Test Coverage

| Page / Feature                                       | Highlights                                                   |
| ---------------------------------------------------- | ------------------------------------------------------------ |
| **Login** (`/login`)                                 | Successful & failed login, message validation, logout flow   |
| **A/B Test** (`/abtest`)                             | Detect A/B variant heading                                   |
| **Broken Images** (`/broken_images`)                 | Detect images with broken sources                            |
| **Challenging DOM** (`/challenging_dom`)             | Validate buttons, table rows, and column structure           |
| **Checkboxes** (`/checkboxes`)                       | Check default states, toggle checkboxes, verify changes      |
| **Drag and Drop** (`/drag_and_drop`)                 | Drag elements between columns and assert new positions       |
| **Dropdown** (`/dropdown`)                           | Select options by value/index, verify default selection      |
| **Dynamic Content** (`/dynamic_content`)             | Verify static content containers and populated text           |
| **Dynamic Controls** (`/dynamic_controls`)           | Add/remove checkboxes, enable/disable input, assert messages |
| **Dynamic Loading Example 1** (`/dynamic_loading/1`) | Wait for hidden elements to become visible after click       |
| **Dynamic Loading Example 2** (`/dynamic_loading/2`) | Wait for elements to appear in the DOM after click           |
| **Exit Intent** (`/exit_intent`)                     | Trigger modal programmatically and validate visibility       |
| **File Upload** (`/upload`)                          | Upload local files and verify uploaded filenames             |

## Project Structure

```text
src/
  pages/       # Page Object classes (BasePage, LoginPage, etc.)
  testdata/    # Centralized test data (credentials)
  helpers/     # Reusable assertion helpers

cypress/
  e2e/         # Test specifications
  support/     # Cypress commands and support hooks
  fixtures/    # Static fixture files (upload sample)

.github/workflows/
  cypress.yml  # GitHub Actions workflow

cypress.config.ts
eslint.config.mjs
tsconfig.json
README.md
```

## Running the Tests

Install dependencies:

```bash
npm install
```

Run all tests:

```bash
npm run test:e2e
```

Open interactive Cypress runner:

```bash
npm run cy:open
```

Run a single spec:

```bash
npm run test:e2e -- --spec "cypress/e2e/file-upload.spec.ts"
```

## Base URL

If `BASE_URL` is not set, tests default to:

```text
https://the-internet.herokuapp.com
```

You can override it, for example:

```bash
BASE_URL=https://the-internet.herokuapp.com npm run test:e2e
```

## Lint and Type-check

```bash
npm run lint
npm run typecheck
```

## CI Pipeline

GitHub Actions runs this sequence on push and pull request:

- `npm ci`
- `npm run lint`
- `npm run typecheck`
- `npm run test:e2e`

Cypress screenshots/videos are uploaded as workflow artifacts.

## Helpers and Reuse

Reusable assertions reduce repeated detail while keeping specs readable:

- `expectCheckboxState(...)`
- `expectColumnHeaders(...)`

Reusable Cypress command:

- `cy.loginAsDefaultUser()`

See:

- `src/helpers/assertions.ts`
- `cypress/support/commands.ts`

## Notes / Troubleshooting

- Exit-intent is triggered programmatically to keep headless runs reliable.
- Some assertions use trimmed text comparisons to avoid false failures from page-level whitespace formatting.

## Learning Points

This repo demonstrates:

- Structuring clean, maintainable Cypress test code
- Applying TypeScript and OOP patterns in automation
- Managing test data separately from tests
- Handling dynamic elements and asynchronous content
- Building robust, readable, and reusable test suites
- Integrating automated tests into CI for portfolio demonstration

## References

- [Cypress Documentation](https://docs.cypress.io/)
- [The Internet - Test Pages](https://the-internet.herokuapp.com/)
