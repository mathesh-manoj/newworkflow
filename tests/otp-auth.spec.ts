
import { test, expect } from '@playwright/test';
import { getLatestOTP } from '../utils/mailhog';

test('OTP Authentication - Complete Flow', async ({ page }) => {

    // Step 1: Open login page
    await page.goto('http://localhost:4000/login.html');

    // Step 2: Enter credentials
    await page.locator('#username').fill('student');
    await page.locator('#password').fill('Password123');

    // Step 3: Click Login
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 4: Verify OTP page
    await expect(page).toHaveURL(/otp\.html/);

    // Step 5: Retrieve OTP from MailHog
    const otp = await getLatestOTP();

    console.log('OTP retrieved successfully');

    // Step 6: Enter OTP
    await page.locator('#otp').fill(otp);

    // Step 7: Verify OTP
    await page.getByRole('button', { name: 'Verify OTP' }).click();

    // Step 8: Verify Dashboard
    await expect(page).toHaveURL(/dashboard\.html/);

    await expect(
        page.getByText('Welcome to Dashboard!')
    ).toBeVisible();

});
