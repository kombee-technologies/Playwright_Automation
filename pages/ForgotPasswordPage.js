export class ForgotPasswordPage {
    constructor(page) {
        this.page = page;
        this.emailInput = page.locator('#email');
        this.resetButton = page.getByRole('button', { name: 'Reset Password' });
    }

    async navigate() {
        await this.page.goto('/forgot-password');
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async clickResetPassword() {
        await this.resetButton.click();
    }
}
