import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmployeePage } from '../pages/EmployeePage';

test.describe('OrangeHRM Employee CRUD', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);

        // Navigate to OrangeHRM
        await loginPage.navigateToLoginPage();

        // Login
        await loginPage.Login(
            'Admin',
            'admin123'
        );

        // IMPORTANT:
        // Use heading instead of getByText('Dashboard')
        // because OrangeHRM has two Dashboard elements.
        await expect(
            page.getByRole(
                'heading',
                { name: 'Dashboard' }
            )
        ).toBeVisible();
    });


    test('Create, Read, Update and Delete Employee', async ({ page }) => {

        const employeePage = new EmployeePage(page);

        // ==========================================
        // CREATE
        // ==========================================

        const firstName = 'Tester';
        const lastName = `Bhanu`;

        const employeeName = `${firstName} ${lastName}`;

        await employeePage.navigateToPIM();

        await employeePage.clickAddEmployee();

        await employeePage.addEmployee(
            firstName,
            lastName
        );

        console.log(
            `Created employee: ${employeeName}`
        );


        // ==========================================
        // READ
        // ==========================================

        await employeePage.searchEmployee(
            employeeName
        );

        await employeePage.verifyEmployeeExists(
            employeeName
        );


        // ==========================================
        // UPDATE
        // ==========================================

        await employeePage.openEmployee(
            employeeName
        );

        await employeePage.updateMiddleName(
            'Automation'
        );


        // ==========================================
        // DELETE
        // ==========================================

        await employeePage.navigateToEmployeeList();

        await employeePage.searchEmployee(
            employeeName
        );

        await employeePage.deleteEmployee(
            employeeName
        );


        // ==========================================
        // VERIFY DELETE
        // ==========================================

        await employeePage.verifyEmployeeDeleted(employeeName);
    });

});