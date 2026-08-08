import { test, expect } from '../../fixtures/base.fixture.js';

test.describe('Login Tests', () => {
    test('Verify user can login successfully', async ({ loginPage }) => {
        await loginPage.navigate();
        await loginPage.login(
            'test@example.com',
            'Password123'
        );
    });
});
