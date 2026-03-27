// This is the support file for Cypress
// You can add custom commands or overwrite existing ones here

// Example of a custom command
Cypress.Commands.add('login', (username, password) => {
  cy.request('POST', '/login', { username, password });
});