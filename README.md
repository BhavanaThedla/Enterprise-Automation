# Enterprise Playwright Automation Framework - OrangeHRM

## Overview

This project is an enterprise-grade UI automation framework developed using **Playwright** and **TypeScript** to automate critical business workflows of the OrangeHRM web application.

The framework follows industry-standard automation practices including **Page Object Model (POM)**, reusable fixtures, data-driven testing, automatic screenshot and video capture on failures, HTML reporting, and CI/CD integration using GitHub Actions.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Playwright | UI Test Automation |
| TypeScript | Programming Language |
| Node.js | Runtime Environment |
| Git & GitHub | Version Control |
| GitHub Actions | Continuous Integration |
| JSON | Test Data Management |
| HTML Report | Test Reporting |

---

## Framework Architecture

```
Enterprise-Automation
│
├── .github
│   └── workflows
│       └── playwright.yml
│
├── fixtures
│   └── baseFixture.ts
│
├── pages
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   ├── AdminPage.ts
│   ├── PIMPage.ts
│   └── LeavePage.ts
│
├── test-data
│   ├── login.json
│   ├── employee.json
│   └── admin.json
│
├── tests
│   ├── login.spec.ts
│   ├── admin.spec.ts
│   ├── pim.spec.ts
│   └── leave.spec.ts
│
├── utils
│
├── screenshots
├── videos
├── playwright-report
├── test-results
│
├── playwright.config.ts
├── package.json
└── README.md
```

---

## Framework Features

- Page Object Model (POM)
- Reusable Fixtures
- Data-Driven Testing using JSON
- HTML Test Reports
- Automatic Screenshot Capture on Failure
- Automatic Video Recording on Failure
- Trace Collection for Debugging
- Cross Browser Execution
- Parallel Test Execution
- GitHub Actions CI/CD Pipeline
- TypeScript Support
- Reusable Utility Functions

---

## Test Scenarios Automated

### Login Module

- Valid Login
- Invalid Login
- Empty Username Validation
- Empty Password Validation
- Logout Functionality

### Admin Module

- Search User
- Filter by User Role
- Reset Search Filters

### PIM Module

- Add Employee
- Search Employee
- Delete Employee

### Leave Module

- Navigate to Leave Module
- Search Leave Records
- Reset Leave Filters

---

## Design Pattern

This framework follows the **Page Object Model (POM)** design pattern.

The project separates

- Page Locators
- Page Actions
- Test Logic
- Test Data
- Fixtures
- Utility Functions

This improves code reusability, maintainability, and scalability while minimizing duplicate code.

---

## Project Structure

| Folder | Description |
|---------|-------------|
| pages | Page Object classes |
| tests | Test scripts |
| fixtures | Reusable fixtures |
| test-data | JSON test data |
| utils | Helper methods |
| screenshots | Failure screenshots |
| videos | Failure videos |
| playwright-report | HTML report |
| test-results | Execution results |
| .github/workflows | GitHub Actions pipeline |

---

## Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

---

## Installation

Clone the repository

```bash
git clone https://github.com/your-username/Enterprise-Automation.git
```

Navigate to the project

```bash
cd Enterprise-Automation
```

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

---

## Running Tests

Run all tests

```bash
npx playwright test
```

Run a specific test file

```bash
npx playwright test tests/login.spec.ts
```

Run in headed mode

```bash
npx playwright test --headed
```

Run on Chromium

```bash
npx playwright test --project=chromium
```

---

## Test Reports

Generate HTML Report

```bash
npx playwright show-report
```

The report includes

- Execution Summary
- Passed Tests
- Failed Tests
- Test Duration
- Screenshots
- Videos
- Traces

---

## Screenshots & Videos

The framework automatically captures

- Screenshot on test failure
- Video on test failure
- Trace files for debugging

Generated artifacts are stored in

```
screenshots/
videos/
test-results/
```

---

## Continuous Integration

The project uses **GitHub Actions** for Continuous Integration.

Pipeline Steps

- Checkout Repository
- Install Dependencies
- Install Playwright Browsers
- Execute Test Suite
- Generate HTML Report
- Upload Test Artifacts

---

## Best Practices Implemented

- Page Object Model (POM)
- Centralized Locators
- Reusable Fixtures
- Data-Driven Testing
- Explicit Assertions
- Clean Project Structure
- Automatic Failure Evidence
- CI/CD Integration
- Modular & Maintainable Code

---

## Future Enhancements

- Allure Reporting
- API Automation using Playwright
- Docker Integration
- Environment Configuration
- Email Test Reports
- Slack Notifications
- Azure DevOps/Jenkins Pipeline Integration

---

## Author

**Bhavana Thedla**

Software Development Engineer in Test (SDET)

**Skills**

- Playwright
- TypeScript
- Automation Testing
- GitHub Actions
- CI/CD
- Page Object Model
- API Testing
