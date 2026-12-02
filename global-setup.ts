import { chromium } from "@playwright/test";

async function globalSetup() {

  const browser = await chromium.launch();

  const page = await browser.newPage();

  await page.goto("https://www.saucedemo.com");

  await page.getByPlaceholder("Username").fill("standard_user");

  await page.getByPlaceholder("Password").fill("secret_sauce");

  await page.getByRole("button", { name: "Login" }).click();

  await page.context().storageState({
    path: "auth.json"
  });

  await browser.close();
}

export default globalSetup;