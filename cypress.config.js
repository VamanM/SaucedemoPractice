const { defineConfig } = require('cypress');

module.exports = defineConfig({
  allowCypressEnv: false,
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    viewportWidth: 1440,
    viewportHeight: 900,
    setupNodeEvents(on, config) {
      return config;
    },
  },
  retries: {
    runMode: 1,
    openMode: 0,
  },
  video: true,
  screenshotOnRunFailure: true,
  chromeWebSecurity: false,
});
