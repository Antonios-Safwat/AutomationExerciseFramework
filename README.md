# Automation Exercise - Playwright Automation Framework

## Overview

This project is an end-to-end test automation framework built using Playwright and TypeScript.

It covers UI and API testing for the [Automation Exercise](https://automationexercise.com/) website.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- API Testing

## Test Coverage

### UI Testing
- User Login
- Product Search
- Product Details
- Add Product to Cart

### API Testing
- Get All Products
- Search Product
- Negative API Scenarios

## Browsers
- Chromium
- Firefox

## Project Structure

```text
AutomationExerciseFramework/
├── pages/
├── tests/
│   ├── ui/
│   └── api/
├── utils/
├── testData/
├── playwright.config.ts
├── package.json
└── README.md
```

## Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project folder:

```bash
cd AutomationExerciseFramework
```

3. Install dependencies:

```bash
npm install
```

4. Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npm test
```

Run UI tests:

```bash
npm run test:ui
```

Run API tests:

```bash
npm run test:api
```

Run Chromium tests:

```bash
npm run test:chromium
```

Run Firefox tests:

```bash
npm run test:firefox
```

## Test Reports

Open the HTML report:

```bash
npm run report
```