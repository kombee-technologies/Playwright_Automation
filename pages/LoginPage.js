export class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailInput = page.locator('input[aria-label="Email"]');
        this.passwordInput = page.locator('input[aria-label="Password"]');
        this.loginButton = page.locator('button:has-text("SIGN IN"), button[aria-label="Submit Button"]');
    }

    async navigate() {
        await this.page.goto('/');
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async login(email, password) {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}
