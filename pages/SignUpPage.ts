import { expect } from '@playwright/test';
import { BasePage } from './base/BasePage';
import { faker } from '@faker-js/faker';
import { LoginPage } from './LoginPage';

export class SignUpPage extends BasePage {

    readonly path = '/auth/register';

    private readonly firstNameInput = this.page.getByLabel('First Name');;
    private readonly lastNameInput = this.page.getByLabel('Last Name');
    private readonly dateOfBirthInput = this.page.getByLabel('Date of Birth *');
    private readonly countrySelect = this.page.getByLabel('Country');
    private readonly postalCodeInput = this.page.getByLabel('Postal code');
    private readonly houseNumberInput = this.page.getByLabel('House number');
    private readonly streetInput = this.page.getByLabel('Street');
    private readonly cityInput = this.page.getByLabel('City');
    private readonly stateInput = this.page.getByLabel('State');
    private readonly phoneNumberInput = this.page.getByLabel('Phone');
    private readonly emailInput = this.page.getByLabel('Email address');
    private readonly passwordInput = this.page.getByLabel('Password');
    private readonly registerButton = this.page.getByRole('button', { name: 'Register' });

    protected async syncElements(): Promise<void> {
        await expect(this.firstNameInput).toBeVisible();
        await expect(this.dateOfBirthInput).toBeVisible();
        await expect(this.countrySelect).toBeVisible();
    }

    async registerUser(): Promise<{ email: string, password: string }> {
        const { firstName, lastName, email, password } = this.generateUserData();

        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.dateOfBirthInput.fill('1990-01-01');
        await this.countrySelect.selectOption('AL');
        await this.postalCodeInput.fill('31905');
        await this.houseNumberInput.fill('1');
        await this.streetInput.fill('Main');
        await this.cityInput.fill('City');
        await this.stateInput.fill('N/A');
        await this.phoneNumberInput.fill('123456123');
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.registerButton.click();
        await new LoginPage(this.page).assertReady();
        return { email, password };
    }

    private generateUserData(): { firstName: string, lastName: string, email: string, password: string } {
        return {
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            email: faker.internet.email(),
            password: 'sowdoh-ruwde8-Tohdyt'
        }
    }
}
