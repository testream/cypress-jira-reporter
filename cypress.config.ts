import 'dotenv/config';
import { defineConfig } from 'cypress';
import { TestreamReporter } from '@testream/cypress-reporter';

const apiKey = process.env.TESTREAM_API_KEY ?? '';
// Upload only when a key is present — lets contributors run tests without a Testream account.
const uploadEnabled = apiKey.length > 0;

export default defineConfig({
  e2e: {
    baseUrl: 'https://example.cypress.io',
    // Disable video recording to keep CI artifacts small.
    video: false,
    // Capture a screenshot on every test failure so Testream can attach it to the Jira result.
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      // The reporter is only instantiated when an API key is available.
      // Without a key, tests still run — results just won't be uploaded.
      if (uploadEnabled) {
        new TestreamReporter({
          on,

          // API Configuration
          // Store TESTREAM_API_KEY in .env locally and in GitHub Actions Secrets for CI.
          apiKey,
          // Your Testream project key — find it in your Testream project settings.
          projectKey: process.env.TESTREAM_PROJECT_KEY ?? '',

          // Upload Configuration
          uploadEnabled,
          failOnUploadError: false,

          // Output Configuration
          outputDir: 'ctrf',
          outputFile: 'ctrf-report.json',

          // Report Options
          // screenshot: true enables uploading failure screenshots to Testream.
          screenshot: true,
          testType: 'e2e',
          minimal: false,

          // Application Info
          appName: 'cypress-jira-reporter-example',
          appVersion: process.env.TESTREAM_APP_VERSION || '1.0.0',

          // Environment
          testEnvironment: process.env.TEST_ENV || 'local',

          // Build Info
          buildName: 'Cypress E2E Tests',

          // commitSha, repositoryUrl, branchName, buildNumber, and buildUrl
          // are auto-detected by the reporter from the CI environment.
        });
      }
    },
  },
});
