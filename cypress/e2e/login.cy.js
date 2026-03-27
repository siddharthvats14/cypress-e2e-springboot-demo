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

const verifyWelcomeMessage = () => {
  // Verify the welcome message and user details are visible
  cy.contains('Welcome').should('be.visible');
  cy.contains('Name:').should('be.visible');
  cy.contains('Role:').should('be.visible');
};

const verifyDetails = () => {
  // Verify additional user details are displayed
  cy.contains('Age:').should('be.visible');
  cy.contains('Role Description:').should('be.visible');
  cy.contains('Your Details').should('be.visible');
  cy.contains('Address').should('be.visible');
  cy.contains('House Number:').should('be.visible');
  cy.contains('Street Number:').should('be.visible');
  cy.contains('City:').should('be.visible');
  cy.contains('State:').should('be.visible');
  cy.contains('Country:').should('be.visible');
  cy.contains('Pincode:').should('be.visible');
  cy.contains('Contact').should('be.visible');
};

describe('Login Page', () => {
  it('should load the login page', () => {
    // Verify the login page loads successfully
    cy.visit('http://localhost:8087/web-app/login');
    cy.contains('Login');
  });

  it('should allow a user to log in', () => {
    // Perform login with default credentials
    login();

    // Verify the URL includes the login path
    cy.url().should('include', '/web-app/login');
  });

  it('should display welcome message and details after login', () => {
    // Perform login and verify user details
    login();
    verifyWelcomeMessage();
    verifyDetails();
  });

  it('should display error for invalid login', () => {
    login('invalidUser', 'wrongPassword');
    cy.contains("Username doesn't exist").should('be.visible');
    cy.url().should('include', '/login');
  });

  it('should show validation when fields are empty', () => {
    cy.visit('http://localhost:8087/web-app/login');
    cy.get('button[type="submit"]').click();

    cy.get('input[name="username"]').then(($input) => {
      const el = $input[0];
      expect(el.checkValidity()).to.be.false;
      expect(el.validity.valueMissing).to.be.true;
    });

    cy.get('input[name="username"]').type('validUser');
    cy.get('button[type="submit"]').click();

    cy.get('input[name="password"]').then(($input) => {
      const el = $input[0];
      expect(el.checkValidity()).to.be.false;
      expect(el.validity.valueMissing).to.be.true;
    });
  });

  it('should redirect to login page on logout', () => {
    login();
    verifyWelcomeMessage();
    cy.contains('Logout').click();
    cy.url().should('include', '/login');
  });
});

describe('API Tests - Username Check', () => {
  it('should verify if a username exists', () => {
    cy.request('GET', `http://localhost:8087/user-service/check-username?username=${credentials.username}`)
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.true; // Adjust based on actual API response
      });
  });

  it('should return false for non-existent username', () => {
    cy.request('GET', 'http://localhost:8087/user-service/check-username?username=invalidUser')
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.be.false; // Adjust based on actual API response
      });
  });
});

describe('API Tests - Login', () => {
  it('should log in successfully with valid credentials', () => {
    cy.request('GET', `http://localhost:8087/user-service/login?loginName=${credentials.username}&password=${credentials.password}`)
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('user'); // Adjust based on actual API response
        expect(response.body.user).to.have.property('loginName', credentials.username);
      });
  });

  it('should return 401 for invalid credentials', () => {
    cy.request({
      method: 'GET',
      url: 'http://localhost:8087/user-service/login?loginName=invalidUser&password=wrongPassword',
      failOnStatusCode: false, // Prevent Cypress from failing the test
    }).then((response) => {
      expect(response.status).to.eq(401);
      expect(response.body).to.have.property('error'); // Adjust based on actual API response
    });
  });
});

describe('Performance Tests', () => {
  it('should measure page load time and ensure it is within acceptable limits', () => {
    const acceptableLoadTime = 2000; // Set acceptable load time in milliseconds

    cy.visit('http://localhost:8087/web-app/login');

    cy.window().then((win) => {
      const loadTime = win.performance.timing.loadEventEnd - win.performance.timing.navigationStart;
      cy.log(`Page load time: ${loadTime}ms`);
      expect(loadTime).to.be.lessThan(acceptableLoadTime);
    });
  });
});

describe('Responsive Design Tests', () => {
  const viewports = [
    { device: 'iPhone', width: 375, height: 667 },
    { device: 'iPad', width: 768, height: 1024 },
    { device: 'Desktop', width: 1280, height: 800 },
  ];

  viewports.forEach((viewport) => {
    it(`should display correctly on ${viewport.device}`, () => {
      cy.viewport(viewport.width, viewport.height);
      cy.visit('http://localhost:8087/web-app/login');

      // Add assertions to verify layout and elements
      cy.contains('Login').should('be.visible');
      cy.get('input[name="username"]').should('be.visible');
      cy.get('input[name="password"]').should('be.visible');
      cy.get('button[type="submit"]').should('be.visible');
    });
  });
});
