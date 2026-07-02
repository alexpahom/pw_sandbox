import { expect } from '@playwright/test';
import { BasePage } from './base/BasePage';

export class AccountPage extends BasePage {
    readonly path = '/account';

    protected async syncElements(): Promise<void> {
        await expect(this.page).toHaveURL(this.path);
    }
}