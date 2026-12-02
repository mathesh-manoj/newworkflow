import { test, expect } from '@playwright/test';

test('API Login and Browser Storage', async ({ request, page }) => {

    // Step 1: API Login
    const loginResponse = await request.post(
        'https://dummyjson.com/auth/login',
        {
            data: {
                username: 'emilys',
                password: 'emilyspass'
            }
        }
    );

    const loginData = await loginResponse.json();
    const token = loginData.accessToken;

    // Step 2: Open Website
    await page.goto('https://example.com');

    // Step 3: Save Token in Local Storage
    await page.evaluate((token) => {
        localStorage.setItem('accessToken', token);
    }, token);

    // Step 4: Retrieve Token from Local Storage
    const savedToken = await page.evaluate(() => {
        return localStorage.getItem('accessToken');
    });

    // Step 5: Verify Token
    expect(savedToken).toBe(token);

    console.log('Token successfully saved in Local Storage');

});

