# Automation Summary

This document summarizes the generated Playwright + JavaScript + BDD (Cucumber.js) automation framework for the Service Foods Trade Portal.

## 1. Components Created & Modified

### Configuration
*   [package.json](file:///c:/Users/DELL/OneDrive%20-%20Kombee%20Technologies%20(I)%20Private%20Limited/Playwright_Automation/package.json): Added `@cucumber/cucumber` as a devDependency and registered BDD execution commands (`npm run bdd`, `npm run bdd:report`).
*   [cucumber.js](file:///c:/Users/DELL/OneDrive%20-%20Kombee%20Technologies%20(I)%20Private%20Limited/Playwright_Automation/cucumber.js): Root configuration for the Cucumber test runner (defining features, step definitions, hooks, and report output).

### Page Object Model (POM)
*   [LoginPage.js](file:///c:/Users/DELL/OneDrive%20-%20Kombee%20Technologies%20(I)%20Private%20Limited/Playwright_Automation/pages/LoginPage.js): Initialized login page locators and page-level actions.
*   [DashboardPage.js](file:///c:/Users/DELL/OneDrive%20-%20Kombee%20Technologies%20(I)%20Private%20Limited/Playwright_Automation/pages/DashboardPage.js): POM class for portal account selection (2KENT), account switching (Odettes Eatery), and navigating to sidebar lists (Order History, Invoices).
*   [StandingOrdersPage.js](file:///c:/Users/DELL/OneDrive%20-%20Kombee%20Technologies%20(I)%20Private%20Limited/Playwright_Automation/pages/StandingOrdersPage.js): POM class for creating standing orders (tester), adding items, filling schedules (days of week, effective date, contact info), and verifying success messages.

### BDD Features & Steps
*   [trade_portal.feature](file:///c:/Users/DELL/OneDrive%20-%20Kombee%20Technologies%20(I)%20Private%20Limited/Playwright_Automation/features/trade_portal.feature): E2E Gherkin script mapping the entire business journey shown in the video.
*   [trade_portal.steps.js](file:///c:/Users/DELL/OneDrive%20-%20Kombee%20Technologies%20(I)%20Private%20Limited/Playwright_Automation/step-definitions/trade_portal.steps.js): JavaScript step bindings implementing the Gherkin statements using Page Objects.

### Lifecycle Management
*   [hooks.js](file:///c:/Users/DELL/OneDrive%20-%20Kombee%20Technologies%20(I)%20Private%20Limited/Playwright_Automation/hooks/hooks.js): Before/After listeners managing Playwright browser instantiation, page context binding, and capture of failure screenshots.

---

## 2. How to Execute Tests

Follow these terminal commands to run the test suite:

### Run Cucumber BDD scenarios
```bash
npm run bdd
```

### View HTML Execution Report
Once the execution completes, open the report in your web browser:
```bash
npm run bdd:report
```

---

## 3. Assumptions and Limitations
1.  **Test Environment Access:** The tests are executed against the UAT site (`https://test.servicefoodsonline.kiwi`). If the site is down, behind a corporate VPN, or credentials expire, the tests will fail at the login stage.
2.  **Date Selectors:** Date inputs in date pickers use standard `.fill()`. If the UAT portal has specialized third-party calendar pickers, these steps might require custom clicking logic.
3.  **Radio Buttons & Checkboxes:** Selector checks in step definitions assume default HTML input tags (`input[type="radio"]` and `input[type="checkbox"]`).
