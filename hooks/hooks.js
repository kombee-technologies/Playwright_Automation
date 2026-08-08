import { BeforeAll, AfterAll, Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { StandingOrdersPage } from '../pages/StandingOrdersPage.js';

// Set default step timeout to 60 seconds
setDefaultTimeout(60 * 1000);

let browser;

BeforeAll(async () => {
    browser = await chromium.launch({ headless: true });
});

Before(async function () {
    this.context = await browser.newContext({
        baseURL: process.env.BASE_URL || 'https://test.servicefoodsonline.kiwi'
    });
    this.page = await this.context.newPage();

    // Bind page objects to Cucumber 'this' context
    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.standingOrdersPage = new StandingOrdersPage(this.page);
});

After(async function (scenario) {
    if (scenario.result?.status === 'FAILED') {
        const screenshot = await this.page.screenshot();
        this.attach(screenshot, 'image/png');
    }
    await this.page.close();
    await this.context.close();
});

AfterAll(async () => {
    await browser.close();
});
