# Cypress Reporter for Jira Teams using Testream

This repository demonstrates how to integrate [Cypress](https://cypress.io) E2E tests with [Testream](https://testream.app) so that test results and failure screenshots are automatically uploaded to your Jira workspace after every CI run.

## What is Testream?

[Testream](https://testream.app) is a test reporting tool for Jira teams. It imports CI/CD test results from native reporters (Vitest, Playwright, Jest, Cypress, .NET, and others), giving your team failure inspection, trends, and release visibility directly inside Jira — without manual test case management.

Once configured, every Cypress run streams structured results to Testream. Failed tests appear in Jira with the full error message and the screenshot taken at the moment of failure attached, so triage starts with complete context.

## Project structure

```
cypress/
  e2e/
    navigation.cy.ts   — page navigation tests (passing + 1 intentional failure)
    actions.cy.ts      — form interaction tests (passing + 1 intentional failure)
    assertions.cy.ts   — DOM assertion tests (passing + 1 intentional failure)
  support/
    commands.ts        — custom Cypress commands
    e2e.ts             — support entry point
cypress.config.ts
.github/workflows/cypress.yml
.env.example
```

The three intentionally failing tests exist so you can see exactly what a failed E2E test looks like inside Testream and Jira — with the error diff, full error message, and the failure screenshot surfaced in the dashboard.

## Getting started

### 1. Install Testream for Jira

Install the **[Testream for Jira](https://marketplace.atlassian.com/apps/3048460704/testream-for-jira)** app from the Atlassian Marketplace into your Jira workspace. This is what surfaces test results, failure artifacts, trends, and dashboards inside Jira.

### 2. Create a Testream project

1. Sign in at [testream.app](https://testream.app) (free plan available).
2. Create a project and copy your API key.

### 3. Install dependencies

```bash
npm install
```

> Requires [Node.js](https://nodejs.org) 18 or later.

### 4. Configure your API key

```bash
cp .env.example .env
# then set TESTREAM_API_KEY=<your key> in .env
```

### 5. Run the tests

```bash
npm test
```

Results are uploaded to Testream automatically when `TESTREAM_API_KEY` is present. Without a key, tests still run locally — no upload occurs.

## Testream reporter configuration

The reporter is configured in `cypress.config.ts` inside the `setupNodeEvents` hook. Key points:

- `uploadEnabled` is automatically set to `false` when no API key is present. The reporter itself is only instantiated when a key exists — so tests still run cleanly without a Testream account.
- `screenshot: true` combined with `screenshotOnRunFailure: true` ensures failure screenshots are captured and uploaded to Testream, where they appear alongside the error in the Jira result.
- `commitSha`, `repositoryUrl`, `branchName`, `buildNumber`, and `buildUrl` are **auto-detected** by the reporter in CI environments — no manual wiring needed.

See the [Testream Cypress reporter docs](https://docs.testream.app/reporters/cypress) for the full list of configuration options.

## CI with GitHub Actions

The workflow at `.github/workflows/cypress.yml` runs all tests on every push and pull request using the official `cypress-io/github-action`. The only secret you need to add is your Testream API key:

**Settings → Secrets and variables → Actions → New repository secret**

| Name | Value |
|---|---|
| `TESTREAM_API_KEY` | your Testream API key |
| `TESTREAM_PROJECT_KEY` | your Testream project key |

## Viewing results in Jira

Once tests are uploaded, open your Testream project and connect it to your Jira workspace. With the **[Testream for Jira](https://marketplace.atlassian.com/apps/3048460704/testream-for-jira)** app installed you get:

- **Dashboard** — pass rates, failure counts, flaky test detection, and execution summaries at a glance
- **Failure Insights** — inspect failed tests with the full error, stack trace, and screenshot captured at failure time
- **Trends & Analytics** — pass/fail trends, duration patterns, and suite growth over custom date ranges
- **Test Suite Changes** — see which tests were added or removed between runs
- **Release Visibility** — link test runs to Jira releases to track quality before shipping
- **Jira Issues** — create issues directly from any failed test with failure context pre-filled

See the [Testream Cypress reporter docs](https://docs.testream.app/reporters/cypress) for the full list of configuration options.
