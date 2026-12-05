import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('the user is on the login page', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
});

When('the user enters valid credentials', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
});

When('clicks the login button', async ({ page }) => {
    await page.getByRole('button', { name: 'Login' }).click();
});

Then('the inventory page should be displayed', async ({ page }) => {
    await expect(page).toHaveURL(/inventory.html/);
});