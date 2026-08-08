Feature: Service Foods Trade Portal End-to-End Flow

  Scenario: Successful end-to-end portal navigation and standing order creation
    Given the user is on the Service Foods login page
    When the user enters email "swapnil.thawre06@gmail.com" and password "password" to login
    And the user selects the test account "2KENT"
    And the user navigates to the My Account page
    And the user switches account to "ODETTES EATERY"
    And the user navigates to the "Users" sidebar section
    And the user navigates to the "Order History" sidebar section
    And the user filters order history for order "OR0089070248" from "11-May-2021"
    And the user navigates to the "Invoice & Credit" sidebar section
    And the user filters invoices from "11-May-2021" to "07-Aug-2026"
    Then the user should see the message "There were no matching results in your invoices report to display."
    When the user navigates to the "Standing Orders" sidebar section
    And the user clicks Create Standing Order and sets name to "tester"
    And the user selects "Last 60 days purchase history" and sets quantity 6 on the first item
    And the user adds the item to the standing order
    And the user submits the create request
    And the user fills the request changes modal with email "swapnil.thawre06@gmail.com", phone "7695057654", effective date "11-Aug-2026", and schedule days:
      | Monday    |
      | Tuesday   |
      | Wednesday |
      | Thursday  |
      | Friday    |
      | Saturday  |
    And the user sends the standing order request
    Then the user should see the standing order request submission success message
