describe('Signup Navigation Test', () => {
  it('should navigate to the signup page from the login page', () => {
    // Visit the login page
    cy.visit('http://localhost:8087/web-app/login');

    // Click on the "Don't have an account? Sign up here" button
    cy.contains("Don't have an account? Sign up here").click();

    // Verify that the URL is the signup page
    cy.url().should('eq', 'http://localhost:8087/web-app/signup');
  });

  it('should verify all fields on the signup page', () => {
    // Visit the signup page directly
    cy.visit('http://localhost:8087/web-app/signup');

    // Verify the presence of the Sign Up text
    cy.contains('Sign Up').should('be.visible');

    // Verify the presence of all fields
    const fields = [
      'Username:',
      'Password:',
      'Name:',
      'Last Name:',
      'Age:',
      'Role:',
      'House Number:',
      'Street Number:',
      'City:',
      'State:',
      'Country:',
      'Pincode:',
      'Primary Contact:',
      'Secondary Contact:',
      'Email ID:',
      'Secondary Email:',
      'Sign Up',
      "Already have an account? Login here"
    ];

    fields.forEach((field) => {
      cy.contains(field, { timeout: 10000 }).scrollIntoView().should('be.visible');
    });
  });

  it('should register a new user with valid data', () => {
    // Visit the signup page directly
    cy.visit('http://localhost:8087/web-app/signup');

    // Wait for the form to load
    cy.get('form', { timeout: 10000 }).should('be.visible');

    // Log the dropdown options for debugging
    cy.get('select[name="roleId"] option').then((options) => {
      const optionTexts = [...options].map((o) => o.textContent.trim());
      cy.log('Dropdown options:', optionTexts);
    });

    // Fill out the signup form
    cy.get('input[name="loginName"]', { timeout: 10000 }).type('newUser');
    cy.get('input[name="password"]', { timeout: 10000 }).type('newPass123');
    cy.get('input[name="name"]', { timeout: 10000 }).type('John');
    cy.get('input[name="lastName"]', { timeout: 10000 }).type('Doe');
    cy.get('input[name="age"]', { timeout: 10000 }).type('30');

    // Dynamically select the first available option if "User" is not found
    cy.get('select[name="roleId"]', { timeout: 10000 }).then(($select) => {
      const options = $select.find('option');
      const userOption = [...options].find((o) => o.textContent.trim() === 'User');
      if (userOption) {
        cy.wrap($select).select('User');
      } else {
        cy.wrap($select).select(options[1].value); // Select the first valid option
      }
    });

    cy.get('input[name="houseNumber"]', { timeout: 10000 }).type('123');
    cy.get('input[name="streetNumber"]', { timeout: 10000 }).type('456');
    cy.get('input[name="city"]', { timeout: 10000 }).type('Metropolis');
    cy.get('input[name="state"]', { timeout: 10000 }).type('NY');
    cy.get('input[name="country"]', { timeout: 10000 }).type('USA');
    cy.get('input[name="pincode"]', { timeout: 10000 }).type('123456');
    cy.get('input[name="primaryContact"]', { timeout: 10000 }).type('1234567890');
    cy.get('input[name="secondaryContact"]', { timeout: 10000 }).type('0987654321');
    cy.get('input[name="email"]', { timeout: 10000 }).type('john.doe@example.com');
    cy.get('input[name="secondaryEmail"]', { timeout: 10000 }).type('john.secondary@example.com');

    // Click the Sign Up button
    cy.get('button[type="submit"]').click();

    // Verify successful registration (adjust the success message as per your application)
    cy.contains('Signup Successful!').should('be.visible');
  });
});

describe('Responsive Design Tests', () => {
  it('should display correctly on mobile, tablet, and desktop', () => {
    const viewports = [
      { device: 'mobile', width: 375, height: 667 },
      { device: 'tablet', width: 768, height: 1024 },
      { device: 'desktop', width: 1280, height: 800 }
    ];

    viewports.forEach(({ device, width, height }) => {
      cy.viewport(width, height);
      cy.visit('http://localhost:8087/web-app/signup');
      cy.log(`Testing on ${device} viewport`);
      cy.contains('Sign Up').should('be.visible');
    });
  });
});

describe('Accessibility Tests', () => {
  it('should allow navigation using keyboard', () => {
    cy.visit('http://localhost:8087/web-app/signup');

    // Ensure the plugin is used for tab navigation
    cy.get('input[name="loginName"]').focus().tab();
    cy.focused().should('have.attr', 'name', 'password');
    cy.focused().tab();
    cy.focused().should('have.attr', 'name', 'name');
  });
});

describe('Performance Tests', () => {
  it('should measure page load time and ensure it is within acceptable limits', () => {
    cy.intercept('GET', '**/*').as('getRequest'); // Intercept all GET requests

    const startTime = performance.now();
    cy.visit('http://localhost:8087/web-app/signup');

    cy.window().then(() => {
      const endTime = performance.now();
      const loadTime = endTime - startTime;
      cy.log(`Page load time: ${loadTime}ms`);
      expect(loadTime).to.be.lessThan(2000); // Ensure load time is under 2 seconds
    });
  });

  it('should verify no unnecessary API calls are made during navigation', () => {
    cy.intercept('**/*').as('allRequests'); // Intercept all requests

    cy.visit('http://localhost:8087/web-app/signup');

    cy.wait('@allRequests').then((interception) => {
      const allowedEndpoints = [
        '/web-app/signup',
        '/web-app/login'
      ];

      const isAllowed = allowedEndpoints.some((endpoint) =>
        interception.request.url.includes(endpoint)
      );
      cy.log(`Intercepted request: ${interception.request.url}`);
      expect(isAllowed).to.be.true; // Ensure only allowed endpoints are called
    });
  });
});

describe('Error Page Tests', () => {
  it('should display 404 page for invalid URLs', () => {
    cy.visit('http://localhost:8087/web-app/invalid-url', { failOnStatusCode: false });
    cy.contains('404 - Page Not Found').should('be.visible');
    cy.contains('Sorry, the page you are looking for does not exist.').should('be.visible');
    cy.contains('Go to Home').should('be.visible');
  });

});