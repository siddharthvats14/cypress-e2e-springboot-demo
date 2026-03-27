// Cypress test for dynamic user roles

describe('Dynamic Role-based Access Tests', () => {
  const baseUrl = 'http://localhost:8087/web-app';

  const login = (username, password) => {
    cy.visit(`${baseUrl}/login`);
    cy.get('input[name="username"]').type(username);
    cy.get('input[name="password"]').type(password);
    cy.get('button[type="submit"]').click();
  };

  const verifyRoleBasedAccess = (role) => {
    cy.contains('Your Details').should('be.visible');
    cy.get('body').then(($body) => {
      if (role === 'USER') {
        cy.contains('All Users').should('not.exist');
        cy.contains('Edit Profile').should('be.visible');
        cy.contains('Logout').should('be.visible');
      } else if (role === 'SUPER_USER') {
        cy.contains('All Users').should('be.visible');
        cy.contains('Edit Profile').should('be.visible');
        cy.contains('Logout').should('be.visible');
      } else if (role === 'ADMIN') {
        cy.contains('All Users').should('be.visible');
        cy.contains('Add User').should('be.visible');
        cy.contains('Delete').should('be.visible');
        cy.contains('Edit Profile').should('be.visible');
        cy.contains('Logout').should('be.visible');
      } else {
        throw new Error('Unknown role detected');
      }
    });
  };

  it('Tests dynamic user roles', () => {
    const testUsers = [
      { username: 'sushant', password: 'pass123' },
      { username: 'svats', password: 'pass123' },
      { username: 'garima', password: 'pass123' },
    ];

    testUsers.forEach((user) => {
      login(user.username, user.password);

      // Dynamically fetch the role from the page
      cy.contains('Role:').invoke('text').then((roleText) => {
        const role = roleText.replace('Role: ', '').trim();
        verifyRoleBasedAccess(role);
      });

      // Logout after each test
      cy.contains('Logout').click();
    });
  });

  it('Tests session persistence after login', () => {
    const user = { username: 'sushant', password: 'pass123' };

    // Log in the user
    cy.visit(`${baseUrl}/login`);
    cy.get('input[name="username"]').type(user.username);
    cy.get('input[name="password"]').type(user.password);
    cy.get('button[type="submit"]').click();

    // Verify login success
    cy.contains('Welcome').should('be.visible');
    cy.contains(`Name:`).should('be.visible');

    // Refresh the page
    cy.reload();

    // Verify the user is still logged in
    cy.contains('Welcome').should('be.visible');
    cy.contains(`Name:`).should('be.visible');
    cy.contains('Logout').should('be.visible');
  });
});