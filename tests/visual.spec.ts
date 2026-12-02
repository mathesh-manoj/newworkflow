import { test,expect } from '@playwright/test';

test("visual regression", async({page})=>{

await page.goto("https://playwright.dev/docs/intro")
await expect(page).toHaveScreenshot("page.png")


})