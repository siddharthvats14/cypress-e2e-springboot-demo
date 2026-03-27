const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: true, // Enable Cypress.env() usage

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}", // Ensure e2e folder is used for specs
    baseUrl: "http://localhost:8087/web-app", // Set the base URL for the application
  },

  component: {
    devServer: {
      framework: "react", // Change to your framework (e.g., vue, angular) if needed
      bundler: "webpack",
    },
    specPattern: "cypress/component/**/*.cy.{js,jsx,ts,tsx}", // Ensure component folder is used for specs
  },
});
