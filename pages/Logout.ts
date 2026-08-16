import { Page } from '@playwright/test';

export class LogoutPage {
  constructor(private page: Page) {}

  async logout() {
    // Open user dropdown
    await this.page.locator('.oxd-userdropdown-tab').click();

    // Click Logout
    await this.page.getByRole('menuitem', { name: 'Logout' }).click();
  }
}