
import { test, expect } from '@playwright/test';
import { getLatestOTP } from '../utils/mailhog';

test('OTP Authentication - Complete Flow', async ({ page }) => {

    
    await page.goto('http://localhost:4000/login.html');

    await page.locator('#username').fill('student');
    await page.locator('#password').fill('Password123');

    
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/otp\.html/);

   
    const otp = await getLatestOTP();

    console.log('OTP retrieved successfully');

    
    await page.locator('#otp').fill(otp);

  
    await page.getByRole('button', { name: 'Verify OTP' }).click();

   
    await expect(page).toHaveURL(/dashboard\.html/);

    await expect(
        page.getByText('Welcome to Dashboard!')).toBeVisible();

});
