import { expect } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { AccountPage } from './AccountPage';

export class LoginPage extends BasePage {

    readonly path = '/auth/login';

    private readonly emailInput = this.page.getByLabel('Email');
    private readonly passwordInput = this.page.getByLabel('Password *', { exact: true });
    private readonly signInButton = this.page.getByRole('button', { name: 'Login' });
    private readonly errorMessage = this.page.getByTestId('login-error');

    protected async syncElements(): Promise<void> {
        await expect(this.emailInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.signInButton).toBeVisible();
    }

    async fillEmail(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }

    async fillPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    async submit(): Promise<void> {
        await this.signInButton.click();
        await Promise.race([
            new AccountPage(this.page).assertReady(),
            expect(this.errorMessage).toBeVisible(),
        ]);
    }

    async login(email: string, password: string): Promise<void> {
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.submit();
    }

    async isErrorMessageVisible(): Promise<boolean> {
        return await this.errorMessage.isVisible();
    }
}
