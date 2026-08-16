import { Page, Locator, expect } from '@playwright/test';

export class EmployeePage {
    readonly page: Page;

    // Navigation
    readonly pimMenu: Locator;
    readonly employeeListMenu: Locator;
    readonly addButton: Locator;

    // Add Employee
    readonly firstNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly saveButton: Locator;

    // Employee List
    readonly employeeNameInput: Locator;
    readonly searchButton: Locator;
    readonly resetButton: Locator;

    // Employee details
    readonly personalDetailsHeading: Locator;

    // Delete
    readonly deleteButton: Locator;
    readonly confirmDeleteButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // -------------------------
        // Navigation
        // -------------------------

        this.pimMenu = page.getByRole('link', { name: 'PIM', exact: true });

        this.employeeListMenu = page.getByRole('link', {
            name: 'Employee List',
            exact: true
        });

        this.addButton = page.getByRole('button', {
            name: 'Add'
        });

        // -------------------------
        // Add Employee
        // -------------------------

        this.firstNameInput = page.getByPlaceholder(
            'First Name'
        );

        this.middleNameInput = page.getByPlaceholder(
            'Middle Name'
        );

        this.lastNameInput = page.getByPlaceholder(
            'Last Name'
        );

        this.saveButton = page.getByRole('button', {
            name: 'Save'
        });

        // -------------------------
        // Employee List
        // -------------------------

        this.employeeNameInput = page.getByPlaceholder(
            'Type for hints...'
        ).first();

        this.searchButton = page.getByRole('button', {
            name: 'Search'
        });

        this.resetButton = page.getByRole('button', {
            name: 'Reset'
        });

        // -------------------------
        // Employee Details
        // -------------------------

        this.personalDetailsHeading = page.getByRole('link', {
            name: 'Personal Details',
            exact: true
        });

        // -------------------------
        // Delete
        // -------------------------

        this.deleteButton = page.getByRole('button', {
            name: 'Delete'
        });

        this.confirmDeleteButton = page.getByRole('button', {
            name: 'Yes, Delete'
        });
    }

    // ==========================================
    // NAVIGATION
    // ==========================================

    async navigateToPIM() {
        await this.pimMenu.click();

        await expect(
            this.page.getByText(
                'Employee Information',
                { exact: true }
            )
        ).toBeVisible();
    }

    async navigateToEmployeeList() {
        await this.pimMenu.click();

        await this.employeeListMenu.click();

        await expect(
            this.page.getByText(
                'Employee Information',
                { exact: true }
            )
        ).toBeVisible();
    }

    // ==========================================
    // CREATE EMPLOYEE
    // ==========================================

    async clickAddEmployee() {
        await this.addButton.click();

        await expect(
            this.page.getByRole('link', {
                name: 'Add Employee',
                exact: true
            })
        ).toBeVisible();
    }

    async addEmployee(
        firstName: string,
        lastName: string
    ) {
        await this.firstNameInput.fill(firstName);

        await this.lastNameInput.fill(lastName);

        await this.saveButton.click();

        await expect(
            this.personalDetailsHeading
        ).toBeVisible();
    }

    // ==========================================
    // READ / SEARCH EMPLOYEE
    // ==========================================

    async searchEmployee(employeeName: string) {
        await this.navigateToEmployeeList();

        await this.employeeNameInput.fill(employeeName);

        // Wait for autocomplete suggestion
        const suggestion = this.page.getByText(
            employeeName,
            { exact: true }
        ).first();

        await expect(suggestion).toBeVisible();

        await suggestion.click();

        await this.searchButton.click();

        await expect(
            this.page
                .locator('.oxd-table-row')
                .filter({
                    hasText: employeeName
                })
        ).toBeVisible();
    }

    async verifyEmployeeExists(employeeName: string) {
        const employeeRow = this.page
            .locator('.oxd-table-row')
            .filter({
                hasText: employeeName
            });

        await expect(employeeRow).toBeVisible();
    }

    // ==========================================
    // UPDATE EMPLOYEE
    // ==========================================

  async openEmployee(employeeName: string) {
    const employeeRow = this.page
        .locator('.oxd-table-row')
        .filter({
            hasText: employeeName
        });

    await expect(employeeRow).toBeVisible();

    // Click the first-name cell
    await employeeRow
        .locator('.oxd-table-cell')
        .nth(2)
        .click();

    await expect(
        this.personalDetailsHeading
    ).toBeVisible();
}

    async updateMiddleName(middleName: string) {
        await this.middleNameInput.fill(middleName);

        await this.saveButton.click();

        await expect(
            this.personalDetailsHeading
        ).toBeVisible();
    }

    // ==========================================
    // DELETE EMPLOYEE
    // ==========================================

   async deleteEmployee(employeeName: string) {
    const employeeRow = this.page
        .locator('.oxd-table-row')
        .filter({
            hasText: employeeName
        });

    await expect(employeeRow).toBeVisible();

    // Select employee
    await employeeRow
        .locator('.oxd-checkbox-input')
        .click();

    // Click Delete
    await this.deleteButton.click();

    // Confirm Delete
    await expect(
        this.confirmDeleteButton
    ).toBeVisible();

    await this.confirmDeleteButton.click();

    // Verify the employee row is removed
    await expect(employeeRow).toHaveCount(0);
}

async verifyEmployeeDeleted(employeeName: string) {
    const employeeRow = this.page
        .locator('.oxd-table-row')
        .filter({
            hasText: employeeName
        });

    await expect(employeeRow).toHaveCount(0);
}
}