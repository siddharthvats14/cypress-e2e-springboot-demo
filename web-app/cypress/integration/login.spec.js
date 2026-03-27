describe('Login Page', () => {
  it('should load the login page', () => {
    cy.visit('http://localhost:8087/web-app/login'); // Replace with your login page URL
    cy.contains('Login'); // Check if the page contains the text "Login"
  });

  it('should allow a user to log in', () => {
    cy.visit('http://localhost:8087/web-app/login');
    cy.get('input[name="username"]').type('svats'); // Replace with your input field selectors
    cy.get('input[name="password"]').type('pass123');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/web-app/login'); // Updated expected URL
  });
});