# Framework Analysis

This document details the analysis of the project requirements, existing files, and the design of the Playwright JavaScript BDD framework.

## 1. Project Requirements & Dependencies

The project is built on the following stack:
*   **Automation Tool:** Playwright
*   **Language:** JavaScript
*   **BDD Framework:** Cucumber.js (`@cucumber/cucumber`)
*   **Design Pattern:** Page Object Model (POM)

---

## 2. Directory Layout & Reused Components

We will integrate the BDD directories into our existing framework layout.

### Existing Files (to be integrated/referenced)
*   [playwright.config.js](file:///c:/Users/DELL/OneDrive%20-%20Kombee%20Technologies%20(I)%20Private%20Limited/Playwright_Automation/playwright.config.js): The Playwright runner configuration.
*   [package.json](file:///c:/Users/DELL/OneDrive%20-%20Kombee%20Technologies%20(I)%20Private%20Limited/Playwright_Automation/package.json): Will be updated with `@cucumber/cucumber` and execution scripts.
*   [.env](file:///c:/Users/DELL/OneDrive%20-%20Kombee%20Technologies%20(I)%20Private%20Limited/Playwright_Automation/.env): Contains environment endpoints and credentials.

### New BDD Directories
*   `features/`: Gherkin feature files describing scenarios.
*   `step-definitions/`: Cucumber step mapping logic calling Page Objects.
*   `hooks/`: Cucumber before/after test setup (browser launching, context, page creation).
*   `pages/`: Extension of existing Page Objects with new pages like `DashboardPage.js` and `StandingOrdersPage.js`.

---

## 3. Technology Stack Choice & Runner Integration

We will use standard **Cucumber.js** with Playwright library APIs for running the Gherkin tests.

### Configuration (`cucumber.js`)
We will create a `cucumber.js` profile in the root directory to define paths for feature files, step definitions, and hooks:
```javascript
export default {
  default: {
    paths: ["features/**/*.feature"],
    import: ["step-definitions/**/*.js", "hooks/**/*.js"],
    format: ["html:reports/cucumber-report.html", "summary"],
    publishQuiet: true
  }
};
```
This is fully compatible with our `"type": "module"` ESM environment.
