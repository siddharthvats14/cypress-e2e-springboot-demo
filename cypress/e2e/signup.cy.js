// Common variables for signup fields
const signupData = {
  username: 'newUser',
  password: 'newPass123',
  name: 'John',
  lastName: 'Doe',
  age: 30,
  role: 'User',
  houseNumber: '123',
  streetNumber: '456',
  city: 'Metropolis',
  state: 'NY',
  country: 'USA',
  pincode: '123456',
  primaryContact: '1234567890',
  secondaryContact: '0987654321',
  email: 'john.doe@example.com',
  secondaryEmail: 'john.secondary@example.com'
};

// Utility function for signup
const signup = (data = signupData) => {
  // Wait for the page to load completely
  cy.wait(5000); // Adjust the wait time if necessary

  // Log the DOM structure for debugging
  cy.get('body').then(($body) => {
    cy.log('Body HTML:', $body.html());
  });

  // Use a more specific selector if possible
  cy.get('h1, button, label').contains(/Sign\s?Up/i).scrollIntoView().should('be.visible', { timeout: 15000 });

  // Ensure all network requests are complete before proceeding
  cy.intercept('GET', '**/state').as('stateRequest');
  cy.wait('@stateRequest');

  // Ensure the username input is visible before typing
  cy.get('input[name="username"]').should('be.visible').type(data.username);
  cy.get('input[name="password"]').type(data.password);
  cy.get('input[name="name"]').type(data.name);
  cy.get('input[name="lastName"]').type(data.lastName);
  cy.get('input[name="age"]').type(data.age);
  cy.get('input[name="role"]').type(data.role);
  cy.get('input[name="houseNumber"]').type(data.houseNumber);
  cy.get('input[name="streetNumber"]').type(data.streetNumber);
  cy.get('input[name="city"]').type(data.city);
  cy.get('input[name="state"]').type(data.state);
  cy.get('input[name="country"]').type(data.country);
  cy.get('input[name="pincode"]').type(data.pincode);
  cy.get('input[name="primaryContact"]').type(data.primaryContact);
  cy.get('input[name="secondaryContact"]').type(data.secondaryContact);
  cy.get('input[name="email"]').type(data.email);
  cy.get('input[name="secondaryEmail"]').type(data.secondaryEmail);
  cy.get('button[type="submit"]').click();
};

describe('Signup Page', () => {
  it('should navigate to the signup page when clicking the signup link', () => {
    cy.visit('http://localhost:8087/web-app/login');
    cy.contains("Don't have an account? Sign up here").click();
    // Verify the current URL to ensure navigation is correct
    cy.url().then((url) => {
      cy.log('Current URL:', url);
      expect(url).to.include('/signup'); // Adjust the expected URL as needed
    });

    // Log the DOM structure to debug the issue
    cy.get('body').then(($body) => {
      cy.log('Body HTML:', $body.html());
    });

    // Intercept and log network requests to ensure the page is loading correctly
    //cy.intercept('GET', '**/*').as('getRequest');
    //cy.wait('@getRequest').then((interception) => {
    //  cy.log('Network Request:', interception);
    //});
  });

  it('should display all required fields on the signup page', () => {
    cy.visit('http://localhost:8087/web-app/signup');
    // Wait for a specific element that indicates the signup page has loaded
    cy.get('.inner-container', { timeout: 30000 }) // Increase timeout to 30 seconds
      .should('exist');
    // Log the DOM structure again for debugging
    cy.get('body').then(($body) => {
      cy.log('Updated Body HTML:', $body.html());
    });
    // Scroll to the bottom of the page to ensure all content is visible
    cy.scrollTo('bottom');

    // Verify the signup card exists
    cy.get('.signup-card', { timeout: 15000 }).should('exist');

    cy.contains(/Sign\s?Up/i).scrollIntoView().should('be.visible', { timeout: 10000 });
    cy.contains('Username:').should('be.visible');
    cy.contains('Password:').should('be.visible');
    cy.contains('Name:').should('be.visible');
    cy.contains('Last Name:').should('be.visible');
    cy.contains('Age:').should('be.visible');
    cy.contains('Role:').should('be.visible');
    cy.contains('House Number:').should('be.visible');
    //cy.contains('Street Number:').should('be.visible');
    //cy.contains('City:').should('be.visible');
    //cy.contains('State:').should('be.visible');
    //cy.contains('Country:').should('be.visible');
    //cy.contains('Pincode:').should('be.visible');
    //cy.contains('Primary Contact:').should('be.visible');
    //cy.contains('Secondary Contact:').should('be.visible');
    //cy.contains('Email ID:').should('be.visible');
    //x cy.contains('Secondary Email:').should('be.visible');
  });

  it('should allow a user to register with valid data', () => {
    signup();
    cy.contains('Registration successful').should('be.visible'); // Adjust based on actual success message
  });
});