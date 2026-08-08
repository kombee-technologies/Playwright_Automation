import { test, expect } from '../../fixtures/base.fixture.js';

test.describe('Forgot Password Tests', () => {
    test('Verify user can request password reset link', async ({ forgotPasswordPage }) => {
        await forgotPasswordPage.navigate();
        await forgotPasswordPage.enterEmail('test@example.com');
        await forgotPasswordPage.clickResetPassword();
    });
});
