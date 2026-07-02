import { expect } from '@playwright/test';
import { BasePage } from './base/BasePage';

export class CheckoutPage extends BasePage {
    readonly path = '/checkout';

    private readonly productTitle = this.page.getByTestId('product-title');
    private readonly proceed1Button = this.page.getByTestId('proceed-1');
    private readonly proceed2Button = this.page.getByTestId('proceed-2');
    private readonly proceed3Button = this.page.getByTestId('proceed-3');
    private readonly finishButton = this.page.getByTestId('finish');
    private readonly countrySelect = this.page.getByTestId('country');
    private readonly postalCodeInput = this.page.getByLabel('Postal code');
    private readonly houseNumberInput = this.page.getByLabel('House number');
    private readonly streetInput = this.page.getByLabel('Street');
    private readonly cityInput = this.page.getByLabel('City');
    private readonly stateInput = this.page.getByLabel('State');
    private readonly paymentMethodHeader = this.page.getByText('Payment Method', { exact: true })
    private readonly paymentMethodSelect = this.page.getByTestId('payment-method');
    readonly paymentSuccessMessage = this.page.getByTestId('payment-success-message');
    private readonly alreadyLoggedInMessage = this.page.getByText('you are already logged in');

    protected async syncElements(): Promise<void> {
        await expect(this.page).toHaveURL(this.path);
    }

    async assertCartContent(title: string): Promise<void> {
        await expect(this.productTitle).toHaveText(title);
    }

    async completeCartStep(): Promise<void> {
        await this.proceed1Button.click();
    }

    async completeSignInStep(): Promise<void> {
        if (await this.alreadyLoggedInMessage.isVisible()) {
            await this.proceed2Button.click();
        } else {
            throw new Error('Checkout sign-in step requires logged-in user');
        }
        await expect(this.proceed3Button).toBeVisible();
    }

    async completeBillingAddressStep(): Promise<void> {
        await this.countrySelect.selectOption('US');
        await this.postalCodeInput.fill('31905');
        await this.houseNumberInput.fill('12');
        await this.streetInput.fill('Zulauf Forest');
        await this.cityInput.fill('South Roadchester');
        await this.stateInput.fill('Alabama');
        await this.proceed3Button.click();
        await expect(this.paymentMethodSelect).toBeVisible();
    }

    async completePaymentMethodStep(): Promise<void> {
        await this.paymentMethodSelect.selectOption('cash-on-delivery');
        await this.finishButton.click();
        await expect(this.paymentSuccessMessage).toBeVisible();
    }

}