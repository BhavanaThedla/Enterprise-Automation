import {test, expect, Page, Browser} from '@playwright/test';
import * as loginData from '../test-data/login.json';
import { LoginPage } from '../pages/LoginPage.ts';

test('Login functionality', async ({ page }) => {


    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.Login("Admin", "admin123");
    await loginPage.verifyDashboard();
})