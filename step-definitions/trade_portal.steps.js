import { Given, When, Then } from '@cucumber/cucumber';

Given('the user is on the Service Foods login page', async function () {
    await this.loginPage.navigate();
});

When('the user enters email {string} and password {string} to login', async function (email, password) {
    await this.loginPage.login(email, password);
});

When('the user selects the test account {string}', async function (accountName) {
    await this.dashboardPage.selectTestAccount();
});

When('the user navigates to the My Account page', async function () {
    await this.dashboardPage.navigateToMyAccount();
});

When('the user switches account to {string}', async function (accountName) {
    await this.dashboardPage.switchAccountTo(accountName);
});

When('the user navigates to the {string} sidebar section', async function (menuName) {
    await this.dashboardPage.clickSidebarMenu(menuName);
});

When('the user filters order history for order {string} from {string}', async function (orderId, fromDate) {
    await this.dashboardPage.filterOrders(orderId, fromDate);
});

When('the user filters invoices from {string} to {string}', async function (fromDate, toDate) {
    await this.dashboardPage.filterInvoices(fromDate, toDate);
});

Then('the user should see the message {string}', async function (messageText) {
    await this.dashboardPage.assertNoInvoicesMessage();
});

When('the user clicks Create Standing Order and sets name to {string}', async function (name) {
    await this.standingOrdersPage.clickCreateStandingOrder();
    await this.standingOrdersPage.enterStandingOrderName(name);
});

When('the user selects "Last 60 days purchase history" and sets quantity {int} on the first item', async function (qty) {
    await this.standingOrdersPage.selectHistoryRadio();
    await this.standingOrdersPage.setFirstRowQuantity(qty);
});

When('the user adds the item to the standing order', async function () {
    await this.standingOrdersPage.clickAddToStandingOrder();
});

When('the user submits the create request', async function () {
    await this.standingOrdersPage.clickSubmitCreateRequest();
});

When('the user fills the request changes modal with email {string}, phone {string}, effective date {string}, and schedule days:', async function (email, phone, effectiveDate, dataTable) {
    const days = dataTable.raw().map(row => row[0]);
    await this.standingOrdersPage.fillRequestModal(email, phone, effectiveDate, days);
});

When('the user sends the standing order request', async function () {
    await this.standingOrdersPage.clickSendRequest();
});

Then('the user should see the standing order request submission success message', async function () {
    await this.standingOrdersPage.assertSubmissionSuccess();
});
