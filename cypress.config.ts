import { defineConfig } from 'cypress';

const baseUrl = process.env.BASE_URL || 'https://the-internet.herokuapp.com';

export default defineConfig({
  allowCypressEnv: false,
  e2e: {
    baseUrl,
    specPattern: 'cypress/e2e/**/*.spec.ts',
    supportFile: 'cypress/support/e2e.ts',
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000
  }
});
