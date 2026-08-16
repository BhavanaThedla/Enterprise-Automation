import {Page, Locator, expect} from '@playwright/test';

class LoginPage {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly dashboardHeader: Locator;


 constructor(page: Page) {
    this.page = page;
    this.username = this.page.getByPlaceholder('Username');
    this.password = this.page.getByPlaceholder('Password');
    this.loginButton = this.page.getByRole('button', { name: 'Login' });
    this.dashboardHeader = this.page.getByRole('heading', { name: 'Dashboard' });
 }

async navigateToLoginPage() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
 }

 async Login(username:string, password:string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
 }

 async verifyDashboard() {
        await expect(this.dashboardHeader).toBeVisible();
    }

}

export { LoginPage };