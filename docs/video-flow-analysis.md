# Video Flow Analysis

This document details the user flow, pages, elements, inputs, and assertions extracted from the reference recording `New Tab - Google Chrome 2026-08-08 11-36-07.mp4`.

## 1. Application Details

*   **Portal Name:** Service Foods Trade Portal
*   **Base URL:** `https://test.servicefoodsonline.kiwi`

---

## 2. Step-by-Step E2E User Flow

### Step 2.1: Navigation & Login
1.  **Page:** Login Page (`/` or `/login`)
2.  **Actions:**
    *   Enter Email: `swapnil.thawre06@gmail.com`
    *   Enter Password: `password` (Note: user updated this in `users.json` to `password`)
    *   Click **SIGN IN** button.
3.  **Locators/Selectors:**
    *   Email Input: `input[type="email"]` or `#email`
    *   Password Input: `input[type="password"]` or `#password`
    *   Sign In Button: `button:has-text("SIGN IN")`

### Step 2.2: Account Selection
1.  **Page:** Account Selection
2.  **Actions:**
    *   Search for Account: Enter `2kent` in the search bar.
    *   Click on the button/option for: **"DO NOT USE - TEST ACCOUNT (2KENT)"**
3.  **Locators/Selectors:**
    *   Account Search Bar: `input[placeholder*="Search"]` or input field
    *   Account Select Button: `button:has-text("2KENT")` or `text="DO NOT USE - TEST ACCOUNT (2KENT)"`

### Step 2.3: Landing Home Page & Navigation to My Account
1.  **Page:** Home Page (`/home`)
2.  **Actions:**
    *   Click the **Account** navigation link in the top-right header.
3.  **Locators/Selectors:**
    *   Account Menu: `header a:has-text("Account")` or `header button:has-text("Account")`

### Step 2.4: Account Switching
1.  **Page:** My Account Page (`/my-account-v2`)
2.  **Actions:**
    *   Click the **Switch Account (10+)** button.
    *   In the modal search bar, enter `odette`.
    *   Click on **"ODETTES EATERY"** from the filtered accounts.
3.  **Locators/Selectors:**
    *   Switch Account Button: `button:has-text("Switch Account")`
    *   Modal Search Bar: `div.modal input` or search field in modal
    *   Account Option: `button:has-text("ODETTES EATERY")`

### Step 2.5: User Management Section
1.  **Page:** My Account Page (`/my-account-v2`)
2.  **Actions:**
    *   Click on **Users** in the left sidebar under Account Management.
3.  **Locators/Selectors:**
    *   Users Menu Item: `nav.sidebar a:has-text("Users")` or `sidebar a[href*="users"]`

### Step 2.6: Order History Filtering
1.  **Page:** Order History Page (`/my-account-v2`)
2.  **Actions:**
    *   Click on **Order History** in the left sidebar.
    *   In the "From" Date picker, enter or select `11-May-2021`.
    *   In the search bar, search for order ID: `OR0089070248`.
    *   Click **GO** button to filter.
3.  **Locators/Selectors:**
    *   Order History Menu: `nav.sidebar a:has-text("Order History")`
    *   Search Bar: `input[placeholder*="Search orders"]`
    *   From Date Field: `input[name="fromDate"]` or date input
    *   Go Button: `button:has-text("GO")`

### Step 2.7: Invoices & Credits Filtering
1.  **Page:** Invoice & Credit Page (`/my-account-v2`)
2.  **Actions:**
    *   Click on **Invoice & Credit** in the left sidebar.
    *   Enter From Date: `11-May-2021`.
    *   Enter To Date: `07-Aug-2026`.
    *   Click **GO** button.
3.  **Assertions/Validations:**
    *   Verify the no results message is displayed: **"There were no matching results in your invoices report to display."**
4.  **Locators/Selectors:**
    *   Invoice & Credit Menu: `nav.sidebar a:has-text("Invoice & Credit")`
    *   From Date Field: `input[name="fromDate"]`
    *   To Date Field: `input[name="toDate"]`
    *   Go Button: `button:has-text("GO")`
    *   No Results Message: `text="There were no matching results in your invoices report to display."`

### Step 2.8: Create Standing Order
1.  **Page:** Standing Orders Page (`/my-account-v2`)
2.  **Actions:**
    *   Click on **Standing Orders** in the left sidebar.
    *   Click **Create Standing Order** button.
    *   Enter Standing Order Name: `tester`.
    *   Select the radio button: **"Last 60 days purchase history"**.
    *   Set quantity `6` for the first item in the list.
    *   Click **ADD TO STANDING ORDER** button.
3.  **Locators/Selectors:**
    *   Standing Orders Menu: `nav.sidebar a:has-text("Standing Orders")`
    *   Create Button: `button:has-text("Create Standing Order")`
    *   Name Input: `input[placeholder*="Standing Order Name"]`
    *   Radio Button: `input[type="radio"][value="history"]` or `label:has-text("Last 60 days purchase history")`
    *   Item Quantity: First row `input[type="number"]`
    *   Add Button: `button:has-text("ADD TO STANDING ORDER")`

### Step 2.9: Submit Standing Order Request
1.  **Page:** Standing Orders Page (`/my-account-v2`)
2.  **Actions:**
    *   Click **SUBMIT CREATE REQUEST** button.
    *   In the modal "REQUEST STANDING ORDER CHANGES", enter:
        *   Email: `swapnil.thawre06@gmail.com`
        *   Phone: `7695057654`
        *   Effective From: `11-Aug-2026`
    *   Check days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.
    *   Click **SEND** button.
3.  **Assertions/Validations:**
    *   Verify the success message: **"Your standing order request has been submitted to our customer services team. You will be notified when this request has been completed."**
4.  **Locators/Selectors:**
    *   Submit Request Button: `button:has-text("SUBMIT CREATE REQUEST")`
    *   Modal: `div.modal-content`
    *   Email Input: `input[type="email"]` in modal
    *   Phone Input: `input[type="tel"]` in modal
    *   Effective From: `input[name="effectiveFrom"]` or date field in modal
    *   Day Checkboxes: `input[type="checkbox"]` corresponding to Monday-Saturday
    *   Send Button: `button:has-text("SEND")`
    *   Success Alert/Message: `div:has-text("Your standing order request has been submitted")`
