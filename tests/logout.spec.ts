import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from '../pages/Logout';

test('Logout from OrangeHRM', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const logoutPage = new LogoutPage(page);

  // Login
  await loginPage.navigateToLoginPage();
  await loginPage.Login('Admin', 'admin123');

  // Verify Dashboard
  await expect(
    page.getByRole('heading', { name: 'Dashboard' })
  ).toBeVisible();

  // Logout
  await logoutPage.logout();

  // Verify user is redirected to Login page
  await expect(
    page.getByPlaceholder('Username')
  ).toBeVisible();
});