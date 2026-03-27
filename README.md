# Microservices-UserManagement — Cypress Hands-On Playground

A Spring Boot microservices application for user profile management — built specifically as a **learning playground for Cypress end-to-end testing**. If you want to get your hands dirty writing real Cypress tests against a real running backend, this project is for you.

---

## What This Project Is

A modular Spring Boot architecture with a Thymeleaf web frontend, covered by a full Cypress E2E test suite. It demonstrates:

- User signup and login flows
- Profile creation and management
- Address and contact information storage
- Service discovery with Eureka
- API Gateway for routing
- CSV-based persistence (no database setup needed)
- Role-based access control (USER / SUPER_USER / ADMIN)
- Visual regression testing with Percy snapshots
- End-to-end Cypress tests you can run, read, and extend

---

## Microservices Structure

| Service | Purpose |
|---|---|
| `web-app` | Frontend (Thymeleaf/HTML) that users interact with — runs on port `8087` |
| `user-service` | Handles authentication, signup, and links to person/contact/address |
| `person-service` | Manages personal details (name, age, etc.) |
| `contact-service` | Manages contact info (phone, email) |
| `address-service` | Manages address info |
| `role-service` | Manages user roles |
| `apiGateway` | Central entry point — routes all requests to the correct microservice |
| `eureka` | Service registry — all services register here so they can discover each other |

---

## How to Build and Run the Project

### Prerequisites

- Java 17+ and Maven installed
- Node.js and npm installed
- All services use CSV files for persistence — no database required

### Step 1 — Build every microservice

Build each service individually using Maven. Run these commands from the root of the project:

```bash
cd eureka
mvn clean install -DskipTests

cd ../apiGateway
mvn clean install -DskipTests

cd ../user-service
mvn clean install -DskipTests

cd ../person-service
mvn clean install -DskipTests

cd ../contact-service
mvn clean install -DskipTests

cd ../address-service
mvn clean install -DskipTests

cd ../role-service
mvn clean install -DskipTests

cd ../web-app
mvn clean install -DskipTests
```

### Step 2 — Start all services

Start the services in the following order (each in a separate terminal, or use the provided `start-services.bat`):

1. `eureka` — must start first (service registry)
2. `apiGateway`
3. `user-service`, `person-service`, `contact-service`, `address-service`, `role-service` (order among these does not matter)
4. `web-app` — start last

To run a service:
```bash
cd <service-folder>
mvn spring-boot:run
```

Or use the batch script (Windows):
```bash
start-services.bat
```

Once everything is up, the web app is available at:
```
http://localhost:8087/web-app
```

---

## Cypress Testing

### Install Cypress dependencies

From the project root:

```bash
npm install
```

### Open Cypress — Interactive Mode

```bash
npx cypress open
```

This opens the Cypress Launchpad where you can choose **E2E Testing** and run any test spec in a real browser with the interactive test runner.

### Run Cypress headlessly — CI Mode

```bash
npx cypress run
```

---

## Cypress Configuration

The Cypress config lives in `cypress.config.js`:

```js
e2e: {
  baseUrl: 'http://localhost:8087/web-app',
  specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}'
}
```

All E2E tests target `http://localhost:8087/web-app`. Make sure all microservices are running before launching Cypress.

---

## E2E Test Suites

All test files live in `cypress/e2e/`.

### `login.cy.js` — Login Page Tests
- Verifies the login page loads correctly
- Tests a successful login with valid credentials
- Checks that welcome message, role, address, and profile details render after login
- Tests error message for invalid credentials
- Tests HTML5 field validation when form is submitted empty

### `signup.cy.js` / `signupworking.cy.js` — Signup Page Tests
- Navigates from login page to signup via the "Sign up here" link
- Verifies all required form fields are present
- Fills in a complete signup form (username, password, name, age, address, contact, email) and submits

### `loginRoles.cy.js` — Role-Based Access Tests
- Logs in with multiple users that have different roles (USER, SUPER_USER, ADMIN)
- Dynamically reads the role from the rendered page and asserts the correct UI elements are visible/hidden for each role:
  - `USER`: Edit Profile and Logout visible; All Users not present
  - `SUPER_USER`: All Users, Edit Profile, and Logout visible
  - `ADMIN`: All Users, Add User, Delete, Edit Profile, and Logout all visible
- Tests session persistence after login

### `percyTest.cy.js` — Percy Visual Regression Tests
- Takes Percy snapshots of the login page, the dashboard after a successful login, and the error state for invalid login
- Requires a Percy token set as an environment variable: `PERCY_TOKEN=<your-token>`
- Run with:
  ```bash
  npx percy exec -- cypress run
  ```

### `spec.cy.js` — Starter Template
- The default Cypress template spec — a clean reference for how a basic test is structured and a good first file to read

---

## Test Ideas to Explore

The file `ideas for using cypress.txt` in the project root contains a curated list of test scenarios intentionally left as exercises, including:

- **Navigation tests** — verify all nav links work and logout redirects to login
- **Dashboard tests** — assert all profile sections (Your Details, Address, Contact) render
- **Form validation tests** — required fields, invalid email/phone format handling
- **API tests** — use `cy.request()` to call REST endpoints directly and assert responses
- **Performance tests** — measure page load times using Cypress timestamps

These are perfect starting points for writing your own tests from scratch.

---

## Component Testing — Coming Soon

Component testing is **configured but not yet active**. The project is currently being migrated to a **React frontend**. Once the migration is complete, Cypress component tests will be added to test individual React components in isolation without needing the full backend running.

The configuration is already in place in `cypress.config.js`:

```js
component: {
  devServer: {
    framework: 'react',
    bundler: 'webpack'
  },
  specPattern: 'cypress/component/**/*.cy.{js,jsx,ts,tsx}'
}
```

Component tests will live in `cypress/component/` once the React conversion is done.

---

## Architecture Deep Dive

### Request Flow (Signup / Login)

1. User submits a form in `web-app`
2. `web-app` builds a REST request via `RestTemplate` and sends it through `apiGateway`
3. `apiGateway` routes it to the correct microservice (e.g., `/user-service/signup`)
4. `eureka` provides service discovery — no hardcoded addresses between services

### Signup Data Flow

1. User fills the signup form in `web-app`
2. `web-app` sends `POST /user-service/signup` via `apiGateway`
3. `user-service` calls `address-service`, `contact-service`, and `person-service` to create related records
4. Each service persists its data to a CSV file
5. `user-service` returns a success response and `web-app` shows confirmation

### Login Data Flow

1. User submits login form in `web-app`
2. `web-app` sends `GET /user-service/login?loginName=...&password=...` via `apiGateway`
3. `user-service` authenticates and fetches related person/contact/address records
4. `web-app` renders the user's full profile

### Why Eureka and API Gateway?

- **Eureka**: Makes the system resilient and scalable — services can restart or move, and Eureka always knows their current location. No hardcoded hostnames between services.
- **API Gateway**: Single entry point for all external traffic. Centralizes routing, and is the right place to add authentication, logging, and rate limiting.
