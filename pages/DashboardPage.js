import { expect } from '@playwright/test';

export class DashboardPage {
    constructor(page) {
        this.page = page;

        // Account Selection
        this.accountSearchInput = page.locator('[data-testid="acSet-txt-search"]');
        this.testAccountOption = page.locator('[data-testid="acSet-btn-0"]');

        // Main Navigation
        this.accountMenuLink = page.locator('[data-testid="lblMainMenu_myAccount"]');

        // Account Switching
        this.switchAccountButton = page.locator('[data-testid="LblSwitchCust"]');
        this.modalSearchInput = page.locator('[data-testid="acSet-txt-search"]');
        this.odettesOption = page.locator('button:has-text("ODETTES EATERY")');

        // Sidebar Navigation
        this.sidebarUsersLink = page.locator('.navigation-title:has-text("Users")');
        this.sidebarOrderHistoryLink = page.locator('.navigation-title:has-text("Order History")');
        this.sidebarInvoiceCreditLink = page.locator('.navigation-title:has-text("Invoice & Credit")');

        // Order History Page elements
        this.orderSearchInput = page.locator('input[aria-label="Search by order number or PO number"]');
        this.orderFromDateInput = page.locator('[data-testid="MyAcDt-From"]');
        this.goButton = page.locator('button:has-text("GO")');

        // Invoice Page elements
        this.invoiceFromDateInput = page.locator('[data-testid="MyAcDt-From"]');
        this.invoiceToDateInput = page.locator('[data-testid="MyAcDt-To"]');
        this.noInvoicesMessage = page.getByText('There were no matching results in your invoices report to display.');
    }

    async selectAccount(accountName) {
        await this.accountSearchInput.fill(accountName);
        await this.page.click(`text="${accountName}"`);
    }

    async selectTestAccount() {
        await this.accountSearchInput.fill('2kent');
        await this.testAccountOption.click();
    }

    async navigateToMyAccount() {
        await this.accountMenuLink.click();
    }

    async switchAccountTo(accountName) {
        await this.switchAccountButton.click();
        await this.modalSearchInput.fill(accountName);
        await this.page.click(`button:has-text("${accountName}")`);
    }

    async clickSidebarMenu(menuName) {
        await this.page.click(`.navigation-title:has-text("${menuName}")`);
    }

    async fillDateField(locator, value) {
        await locator.focus();
        await this.page.keyboard.press('Control+A');
        await this.page.keyboard.press('Backspace');
        await locator.fill(value);
        await locator.press('Tab');
    }

    async filterOrders(orderId, fromDate) {
        await this.fillDateField(this.orderFromDateInput, fromDate);
        await this.orderSearchInput.fill(orderId);
        await this.goButton.click();
    }

    async filterInvoices(fromDate, toDate) {
        await this.fillDateField(this.invoiceFromDateInput, fromDate);
        await this.fillDateField(this.invoiceToDateInput, toDate);
        await this.goButton.click();
    }

    async assertNoInvoicesMessage() {
        await expect(this.noInvoicesMessage).toBeVisible();
    }
}
