// Common variables for username and password
const credentials = {
  username: 'newUser', // Default username for login
  password: 'newPass123' // Default password for login
};

// Utility functions for common actions
const login = (username = credentials.username, password = credentials.password) => {
  // Visit the login page
  cy.visit('http://localhost:8087/web-app/login');

  // Enter username and password
  cy.get('input[name="username"]').type(username);
  cy.get('input[name="password"]').type(password);

  // Submit the login form
  cy.get('button[type="submit"]').click();
};

// Ensure PERCY_SERVER_ADDRESS is accessed correctly
const percyServerAddress = Cypress.env('PERCY_SERVER_ADDRESS');

describe('Percy Visual Regression Tests', () => {
  it('should take a Percy snapshot of the login page', () => {
    cy.visit('http://localhost:8087/web-app/login');
    cy.percySnapshot('Login Page Snapshot');
  });

  it('should take a Percy snapshot after successful login', () => {
    login();
    cy.percySnapshot('Dashboard Snapshot');
  });

  it('should take a Percy snapshot of the error message for invalid login', () => {
    login('invalidUser', 'wrongPassword');
    cy.contains("Username doesn't exist").should('be.visible');
    cy.percySnapshot('Invalid Login Error Snapshot');
  });

  it('should take a Percy snapshot of the logout page', () => {
    login();
    cy.contains('Logout').click();
    cy.url().should('include', '/login');
    cy.percySnapshot('Logout Page Snapshot');
  });
});